---
source: src/infrastructure/http/etag.ts
source_sha256: 72c1fc22f640f45042ec7cd01fe58b88f6cfc49d544932536b8b7ff422c89db1
context_sha256: a68cde1f1597bea3eb1c612db1b0bff9627b7ecf6035c512288c6347fbff45b4
generated_at: 2026-12-19T11:01:44.017320+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/etag.ts

## Purpose
Client-side conditional writes. It remembers the `ETag` that GET, PATCH and some POST responses return for a resource. It sends that tag back as `If-Match` on the next PUT/PATCH of the same resource. If someone else changed the record in between, the server answers 412, and a form turns that into "reload". DELETE never carries `If-Match`. It is a leaf of the http tier and imports only `url.ts`.

## Key elements
- `tags` (module-private `Map`): the last tag seen per resource, keyed by pathname such as `/notes/abc`. It is plain module state, not a Pinia store, so it survives route changes.
- `knownEtag(url)`: returns the tag held for a resource, or `undefined` if it was never read through here.
- `forgetEtag(url)`: drops one resource's tag, so its next write goes out unconditionally. It is meant for writes that deliberately carry no fence, such as a bulk import.
- `clearEtags()`: drops all tags. It is used on sign-out and in specs.
- `onEtagRequest(config)`: the request interceptor. For PUT/PATCH it sets `If-Match` from the held tag. It leaves the config alone if the caller already set `If-Match` or no tag is held.
- `onEtagResponse(response)`: the response interceptor. It returns the response untouched. It does three things:
  - A GET or PATCH answer with an `ETag` stores that tag for the request path.
  - Any non-GET response drops every held tag whose key is the request path or a parent of it, because the write made those tags stale.
  - A POST answer with both an `ETag` and a `Content-Location` naming a record whose tag was held when the action was sent stores the new tag for that record. Examples are cancel, override-status and activate.
- Internal: `TAGGING_METHODS` (`get`, `patch`), `CONDITIONAL_METHODS` (`put`, `patch`) and `isUnder(path, key)`, which is true when `path` is `key` or lies below it.

## Relationships
- `url.ts`: supplies `toPathname`. Every map key, in lookups, deletions and the `Content-Location` handling, is normalised through it.
- `install.ts`: the neighbouring http-tier file. The header comment says the interceptors are wired onto the shared axios instance elsewhere in the http tier, so this file does not show `install.ts` doing that wiring. This file does not import `install.ts`.

## Notes
- A PUT response carries no tag (RFC 9110 §9.3.4). A PUT is not a tagging method, and as a non-GET it also drops the tags held under its path. The next conditional write of that resource therefore goes out without `If-Match` unless the resource is read again first.
- Because a successful non-GET drops tags under its path, a POST such as `/notes/1/publish` invalidates the tag held for `/notes/1`. The exception is the `Content-Location` case above, where the record gets its new tag.
- "Held" for the `Content-Location` case is judged before the drop, meaning at the moment the action was sent.
- A resource never read through this module is written unconditionally, which is the API's default.
