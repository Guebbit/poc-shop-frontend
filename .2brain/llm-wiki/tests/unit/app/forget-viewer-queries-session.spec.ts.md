---
source: tests/unit/app/forget-viewer-queries-session.spec.ts
source_sha256: 48584a4c12468245b1afe0803aea0367e071e196a0c523987292434a994b213c
context_sha256: 176bcf15027e31dfdab92f655c9699f17d1eda423289cdda393d0f573da05e0d
generated_at: 2026-12-14T14:36:52.389486+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/forget-viewer-queries-session.spec.ts

## Purpose
Unit spec for `forgetQueriesOnViewerChange`, run through the real HTTP interceptor chain against MSW's node interceptor. It checks that when a request's own 401 ends the session (in either `jwt` or `cookie` mode), the resulting cache drop does not cancel that in-flight request. A write must still reject with its 401, and a public read must still resolve rather than return "success with nothing in it".

## Key elements
- `API` / `scenario` – base URL (`http://api.test`) and a mutable flag (`publicRead`) that decides how `GET /orders` answers.
- `handlers` – MSW stubs: `GET /orders` returns 401 unless `publicRead` is set and no `authorization` header is present (then `{ items: ['public'] }`); `POST /account/refresh` always returns 401.
- `boot(mode)` – resets modules and stubs `VITE_API_URL`. It then dynamically imports the transport, session, account module, credential store, query client, `forget-viewer-queries` and `@guebbit/vue-toolkit`, and wires them as `main.ts` does:
  - registers the session credential and installs the interceptors;
  - sets the credential mode (cookie session or access token `'token'`) and a customer viewer;
  - calls `forgetQueriesOnViewerChange` with a stub router.
  
  It returns `orvalMutator`, `queryClient`, a `fetchAny` from `useStructureRestApi` (resource key `probe`), and the session store.
- `beforeEach` – registers the handlers, sets a fresh Pinia, resets `scenario`, and stubs `BroadcastChannel` as `undefined`.
- Write cases (`describe.each` over `jwt`/`cookie`, `it.each` unkeyed/keyed): `fetchAny` rejects with status 401, `session.isAuth` is `false`, and no `['probe']` queries remain in the cache.
- Public read cases:
  - `jwt` resolves with the guest replay `{ items: ['public'] }`.
  - `cookie` rejects with 401, because the cookie is sent on every request and no replay happens.

## Relationships
- `tests/support/unit/install-interceptors.ts` – `installInterceptors()` attaches the real interceptor chain during `boot`.
- `tests/support/unit/msw-server.ts` – exports the MSW `server`, which the spec registers its stub endpoints on in `beforeEach`.
- `tests/support/unit/fixtures.ts` – `aProblem(401, ...)` builds the 401 error bodies.
- `tests/support/stub.ts` – `asStub` produces the partial router object passed to `forgetQueriesOnViewerChange`.
- Application modules under test are imported with `@/` aliases, not through the listed neighbors.

## Notes
- The first line, `// requires-module: account`, marks a dependency on the account module.
- The header says it mirrors `src/modules/account/tests/session-refresh.spec.ts`.
- Modules are re-imported for each case through `vi.resetModules()`, so module-level state such as the `BroadcastChannel` starts fresh. No case here is cross-tab.
