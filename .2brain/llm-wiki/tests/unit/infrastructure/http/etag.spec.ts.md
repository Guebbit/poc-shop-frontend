---
source: tests/unit/infrastructure/http/etag.spec.ts
generated_at: 2026-12-19T12:19:32.847950+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/etag.spec.ts

## Purpose
Vitest unit tests for the `etag.ts` module under test (imported as `@/infrastructure/http/etag.ts`), the client half of conditional writes. The module remembers the `ETag` that reads and writes answer with, sends it back as `If-Match` on later writes of the same resource, and forgets it once a tagless answer has made it stale. The tests guard against lost updates (a write that never carries the guard) and against spurious 412s (a write that carries a tag certain to be refused).

## Key elements
- **`answered(method, url, etag?, location?)`**: builds a stubbed `AxiosResponse` with `config.method`/`url` and optional `etag` and `content-location` headers.
- **`outgoing(method, url, headers?)`**: builds a stubbed `InternalAxiosRequestConfig` with real `AxiosHeaders`, so `has`/`set` behave as in production.
- **`ifMatchOf(config)`**: reads the `If-Match` header from a request config.
- **`beforeEach(clearEtags)`**: resets the tag store before every test.
- **`describe('forgetEtag')`**: drops one resource's tag and leaves the others.
- **`describe('onEtagResponse')`**: covers the response interceptor.
  - Stores the tag under the path, without the query string.
  - A PATCH answer replaces the old tag.
  - Returns the same response object untouched.
  - A tagless read is ignored.
  - A tagless action (POST) or a DELETE forgets the resource. Matching is by path, so `/orders/o1/cancel` does not affect `/orders/o10`.
  - A POST action's tag is taken only if `Content-Location` names a record that is already held. Absolute URLs are read by their path.
  - A tag from a POST action that names no record, or one that isn't held, is ignored.
  - A PUT or DELETE never takes a tag from `Content-Location`. It drops the held record instead.
- **`it.each` "a write that moves a held record and answers without a tag"**: covers address PUTs, payments, notes, a secret DELETE and an account sub-action. Each drops the tag. The next PATCH then goes out without `If-Match` until a fresh GET brings the new tag back.
- **`describe('onEtagRequest')`**: covers the request interceptor.
  - Sends the known tag as `If-Match` on PUT and PATCH, case-insensitively.
  - Sends nothing on DELETE, GET or POST.
  - Sends nothing for a resource never read.
  - Keeps an `If-Match` the caller set itself.
  - Matches an absolute URL by its path.
- **`describe('clearEtags')`**: empties the store, so the next person on the same browser inherits no tags.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to cast partial objects to `AxiosResponse` and `InternalAxiosRequestConfig`.
- Tests the exports `clearEtags`, `forgetEtag`, `knownEtag`, `onEtagRequest` and `onEtagResponse` from the `etag.ts` module, which it imports through the `@/infrastructure/http/etag.ts` alias.
- Uses `AxiosHeaders` from `axios` for real header semantics.

## Notes
- The tag store is module-level state. Tests depend on `beforeEach(clearEtags)` to stay isolated.
- The comments in the file say the store re-reads a record with a plain GET after a tagless write, and that the new tag comes back that way.
