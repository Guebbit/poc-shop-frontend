---
source: tests/unit/infrastructure/http/http-etag.spec.ts
source_sha256: 6d07b8a035e9927626c19cad04a7dd9481ef27bf159441ef3866bb8fdf5ffd68
context_sha256: 182c8ff9fa52c9ff44b3250baacd68c054a1e1fe4c0a5193b94c2ce2234fcac9
generated_at: 2026-12-14T14:45:20.571828+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/http-etag.spec.ts

## Purpose
Vitest spec that checks conditional-write (`ETag` / `If-Match`) behavior through the real `@/infrastructure/http` interceptor chain, run against MSW's node interceptor rather than a stubbed adapter. It verifies what actually arrives at the server and that the interceptors are registered in the right order on the shared axios instance. `etag.spec.ts` covers the same rules on the two interceptors alone.

## Key elements
- `handlers` — stub endpoints for `/products/p1`, mounted on the shared MSW server in `beforeEach`:
  - `GET` returns the current `ETag`. It can be held back via `hold`.
  - `PATCH` records the `If-Match` it received in `patchIfMatch`. It returns a 412 problem (`PRECONDITION_FAILED`) if the header doesn't match the current tag. Otherwise it bumps the version by 100 and answers the new tag.
  - `POST /products/p1/restore` changes the row and answers no tag.
- `serverVersion`, `patchIfMatch`, `hold` — per-test mutable state, reset in `beforeEach`.
- `tag(version)` — formats a version as a quoted ETag string.
- `loadHttp()` — calls `vi.resetModules()`, stubs `VITE_API_URL`, imports `@/infrastructure/http` fresh, then runs `installInterceptors()`. Each test therefore gets a new axios instance and new tag memory.
- `startHeldRead(orvalMutator)` — sets viewer `A` in the session store, starts a `GET` the server holds, and returns `read`, `arrived` and `release`.
- Test group "conditional writes over the wire":
  - The tag from a read is sent as `If-Match` on the write.
  - A second edit chains on the first write's answered tag.
  - A write with no prior read is unconditional.
  - A record that moved after the read surfaces as a 412 error with `errors[0].code = PRECONDITION_FAILED`.
  - An action that answers no tag makes the client forget the tag, so the next `PATCH` has no `If-Match`.
- Test group "a tag answered after the person changed":
  - If the viewer switches from A to B before the held read answers, the tag is not kept, and B's write goes out with no `If-Match`.
  - If the same person is still present, the tag is kept.

## Relationships
- `tests/support/unit/msw-server.ts` — provides the shared `server`, which this file registers its handlers on before each test.
- `tests/support/unit/install-interceptors.ts` — `installInterceptors()` is awaited after each fresh import of the http module.
- `tests/support/unit/fixtures.ts` — `aProblem(status, errors)` builds the 412 response body.

## Notes
- The module is re-imported per test because the instance, interceptors and tag memory are created at import time.
- The sibling spec `src/modules/<name>/tests/session-refresh.spec.ts` uses the same real-server approach.
- Tests use promise chains instead of `async`/`await`. The held read relies on `Promise.withResolvers`.
