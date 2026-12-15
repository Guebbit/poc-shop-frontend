---
source: src/infrastructure/http/etag.ts
source_sha256: 72c1fc22f640f45042ec7cd01fe58b88f6cfc49d544932536b8b7ff422c89db1
context_sha256: ef982f702f599851067b69afbb91f1d2b86e9a8b6900b591c68c1fde8d1f98f0
generated_at: 2026-12-14T09:57:40.666654+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/etag.ts

## Purpose
Client-side optimistic concurrency for the shared axios instance. It remembers the `ETag` that GET, PATCH and action responses return, and sends it back as `If-Match` on the next PUT/PATCH of the same resource, so the server can answer 412 if someone else changed the record in between. DELETE deliberately carries no `If-Match`. It is a leaf of the http tier and imports only `url.ts`.

## Key elements
- `tags` (private): module-level `Map` of resource path to last-seen tag. It is not a Pinia store, because it is transport bookkeeping and must survive route changes.
- `knownEtag(url)`: returns the tag held for a resource, or `undefined` if none.
- `forgetEtag(url)`: drops one resource's tag so its next write is unconditional (e.g. bulk imports that warn instead of fencing).
- `clearEtags()`: drops all tags, for sign-out and for specs.
- `onEtagRequest(config)`: request interceptor. On PUT/PATCH, it sets `If-Match` from the held tag unless the caller already set one. A resource with no tag goes out unconditionally.
- `onEtagResponse(response)`: response interceptor. It stores tags and invalidates stale ones, and returns the response untouched.
  - A GET or PATCH response with an `ETag` stores the tag under the request path.
  - Any non-GET response drops every held tag whose path is the request path or a prefix of it (`isUnder`).
  - Exception: a POST response with both an `ETag` and a `Content-Location` naming a resource whose tag was already held (cancel, override-status, activate) stores the new tag under that location.

## Relationships
- `src/infrastructure/http/url.ts`: `toPathname` normalises every URL used as a map key, whether it comes from the request config, the response config, `Content-Location` or the callers' arguments.
- `src/infrastructure/http/install.ts`: the module comment says the interceptors are wired onto the shared axios instance. This neighbor is presumably where `onEtagRequest` and `onEtagResponse` are attached.
- `src/app/forget-viewer-queries.ts`: it is a graph neighbor. The file's code shows no direct interaction, so the likely link is a sign-out or reset path that uses `clearEtags`/`forgetEtag`.

## Notes
- A PUT response carries no tag (RFC 9110 §9.3.4). A successful PUT therefore drops the held tag, and the next conditional write goes out unconditionally. Only GET and PATCH responses (`TAGGING_METHODS`) store tags.
- The invalidation in `onEtagResponse` runs before the POST tag is stored. Whether a record was "held" is therefore decided before the drop, which is why `heldNamed` is computed first.
- An action under a held path, such as `/notes/1/publish`, invalidates the tag for `/notes/1` unless the POST-with-`Content-Location` exception applies.
- A tag is only kept if it is a non-empty string.
