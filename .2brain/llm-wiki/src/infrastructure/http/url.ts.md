---
source: src/infrastructure/http/url.ts
source_sha256: e9283c3f17eb26996e5df63aa98315234cb77d3a85cc09c7af80214b2b136525
context_sha256: b2ecbf460207fb330a406648a0ae262e73d73cb5db5155ea02609a62b80618d7
generated_at: 2026-12-14T09:59:59.860560+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/url.ts

## Purpose
Defines the single rule for turning an Axios request URL into the pathname the HTTP layer matches on: it strips the scheme/host and query string and guarantees a leading slash. It is a leaf module, so every consumer that matches URLs uses the same normalization and cannot recognise different sets of URLs.

## Key elements
- `toPathname(url: string | undefined): string`: returns a normalized pathname.
  - A missing or empty URL returns `/`.
  - A URL starting with `http://` or `https://` is parsed with `new URL(...)` and its `pathname` is used. Anything else is treated as relative and used as-is.
  - Everything from the first `?` onward is dropped.
  - A leading `/` is added if it is missing.

## Relationships
- `response-schema-map.ts` reads it to match request URLs against route patterns, per the module doc.
- The session credential's `onUnauthorized` reads it to check a URL against the exclusion set, per the module doc.
- `etag.ts` and `interceptors.ts` are graph neighbors, but the file content shows no direct interaction with them.

## Notes
- Only the query string is stripped. A `#fragment` in a relative URL is not removed.
- Scheme detection is a case-sensitive prefix check for `http://` or `https://`. Other forms, such as protocol-relative `//host/path` or uppercase schemes, are treated as relative paths and just get a leading `/` if they lack one.
- `new URL()` throws on a malformed absolute URL, and nothing here catches the error.
