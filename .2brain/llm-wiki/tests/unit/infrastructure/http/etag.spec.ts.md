---
source: tests/unit/infrastructure/http/etag.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:45:06.955505+00:00
=======
generated_at: 2026-12-19T06:37:37.493920+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/etag.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `src/infrastructure/http/etag.ts`, the client side of conditional writes. The module remembers the `ETag` from reads and writes, sends it back as `If-Match` on the next write to that resource, and forgets it when a response without a tag has made it stale. The tests guard against two failures: a write that goes out without its guard (lost update), and a write that carries a tag the server is certain to refuse (a spurious 412).
=======
Vitest unit tests for the `etag.ts` module under `infrastructure/http`, the client half of conditional writes. The module remembers the `ETag` that a read or write answered with, sends it back as `If-Match` on the next write of that resource, and forgets it when a tagless answer has made it stale. The tests guard against two failures: a write that never carries the guard (lost update), and a write that carries a tag certain to be refused (a spurious 412).
>>>>>>> core

## Key elements
- `answered(method, url, etag?, location?)`: builds a stubbed `AxiosResponse` with `config.method`/`config.url` and optional `etag` and `content-location` headers.
- `outgoing(method, url, headers?)`: builds a stubbed `InternalAxiosRequestConfig` with real `AxiosHeaders`, so `has`/`set` behave as in production.
- `ifMatchOf(config)`: reads the `If-Match` header from a request config.
- `beforeEach(clearEtags)`: resets the tag store before every test.
<<<<<<< HEAD
- `describe('forgetEtag')`: drops one resource's tag and leaves the others.
- `describe('onEtagResponse')` covers:
  - **Reads and PATCH:** the tag is stored by the path without its query string, and a PATCH replaces the old tag.
  - **Return value:** the response is returned untouched.
  - **Missing tag:** a read without a tag is ignored. An action or DELETE without a tag forgets the resource it changed.
  - **Id prefixes:** `/orders/o1/cancel` does not clear `/orders/o10`.
  - **Action tags:** an action answer's tag is ignored unless `Content-Location` names a record that is already held. Absolute `Content-Location` URLs are matched by path. If the action answers with a `Content-Location` but no tag, the held tag is dropped.
  - **PUT and DELETE:** a tag is never taken from these, even with a matching `Content-Location`. The held tag is dropped instead.
- `describe('a write that moves a held record…')`: a table-driven (`it.each`) set of untagged writes. These are address PUTs, payments, order notes, a withdrawn note, a webhook secret DELETE and an account sub-action. Each drops the tag, so the next PATCH has no `If-Match`. After a fresh GET, `If-Match` carries the new tag.
- `describe('onEtagRequest')`:
  - **Verbs:** the known tag is sent as `If-Match` on `put`/`patch`, including uppercase `PATCH`. Nothing is sent on DELETE, GET or POST.
  - **Unknown resources:** nothing is sent, so the write stays unconditional.
  - **Caller headers:** an `If-Match` the caller already set is kept.
  - **URLs:** absolute request URLs are matched by path.
- `describe('clearEtags')`: drops all held tags so the next user on the same browser inherits none.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to build partial `AxiosResponse` and `InternalAxiosRequestConfig` objects without constructing full axios types.
- Exercises `forgetEtag`, `knownEtag`, `onEtagRequest`, `onEtagResponse` and `clearEtags` from `src/infrastructure/http/etag.ts` (imported through the `@/` alias). `onEtagRequest` and `onEtagResponse` are the request and success-response interceptors.
- Uses `AxiosHeaders` from `axios` directly.

## Notes
- Tags are keyed by resource path. Query strings are stripped and absolute URLs are reduced to their path.
- A response's own URL is not trusted for action POSTs. A new tag is accepted only when `Content-Location` names a record already held.
- The table-driven block's comment says the store re-reads the record after such writes, and that a plain GET hands the new tag back.
=======
- Suites, covering these exports of `etag.ts`:
  - `forgetEtag` drops a single resource's tag and leaves the others.
  - `onEtagResponse` covers the response-interceptor rules (below).
  - A parameterized `it.each` suite covers writes that move a held record and answer without a tag.
  - `onEtagRequest` covers `If-Match` injection.
  - `clearEtags` drops every held tag.

### Behaviors asserted
- **`onEtagResponse`**
  - Stores tags by path with the query string stripped.
  - A PATCH answer replaces the old tag.
  - Returns the same response object unchanged.
  - A read with no tag is ignored.
  - A tagless action (e.g. `POST /orders/o1/cancel`) or a DELETE forgets the resource.
  - Forgetting matches by path segment: `/orders/o1/cancel` does not forget `/orders/o10`.
  - An action answer that names no record does not store its tag.
  - An action answer with `Content-Location` naming a held record stores the new tag.
  - `Content-Location` may be an absolute URL; only its path is used.
  - `Content-Location` naming a record not held is ignored.
  - An action answering `Content-Location` but no tag drops the held tag.
  - A PUT or DELETE never takes a tag from `Content-Location`. It drops the tag instead.
- **Tagless writes** (address PUTs, payments, notes, secret DELETE, account sub-action) drop the held tag. The next PATCH then goes out without `If-Match`, until a fresh GET restores a tag.
- **`onEtagRequest`**
  - Sends the known tag as `If-Match` on put/patch, case-insensitively.
  - Sends nothing on DELETE, GET or POST.
  - Sends nothing for a resource never read.
  - Keeps a caller-set `If-Match`.
  - Matches absolute request URLs by path.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to cast partial objects to `AxiosResponse` and `InternalAxiosRequestConfig`.
- Exercises `knownEtag`, `forgetEtag`, `clearEtags`, `onEtagRequest` and `onEtagResponse` from the `etag.ts` module under test (imported through the `@/infrastructure/http/etag.ts` alias).
- Uses `AxiosHeaders` from axios for request headers.

## Notes
- Tests call the interceptor functions directly, with no HTTP client or network.
- The it.each suite comment says the store re-reads the record after such writes, so a plain GET hands back the new tag.
- `clearEtags` is tested on its own because a held tag must not carry over to the next person on the same browser.
>>>>>>> core
