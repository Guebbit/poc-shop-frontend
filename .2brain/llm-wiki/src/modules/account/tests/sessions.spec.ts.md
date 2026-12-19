---
source: src/modules/account/tests/sessions.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:31:13.424410+00:00
=======
generated_at: 2026-12-19T06:16:33.375963+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/sessions.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for the account device-sessions store (`useAccountSessionsStore`): listing sessions, revoking one, and keeping the list correct when the signed-in person changes or reads overlap. Only the HTTP transport is mocked, with answers keyed by request URL (same pattern as `profile.spec.ts`).

## Key elements
- **`responses`**: per-test map of `"METHOD /url"` to the canned payload. It is reset in `beforeEach` with `GET /account/sessions` returning one session `s1` and `DELETE /account/sessions/s1` returning `undefined`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a mock that looks up `responses` by method and URL. It passes the result through `parseOrvalFixture`.
- **`aSession(id)`**: builds a session fixture with `current: true` and the required `createdAt` and `expiration` dates.
- **`requestedUrls()`**: lists every URL passed to the mocked transport, in call order.
- **`person(id)`**: stubs a `SessionViewer` through `asStub`.
- **`listOf(id)`**: builds a parsed list response containing one session.
- **`describe('useAccountSessionsStore')`**:
  - Revoking a session fetches the list, deletes the session, then fetches the list again (`/account/sessions`, `/account/sessions/s1`, `/account/sessions`).
  - Revoking with `{ current: true }` skips the reload, because the caller's cookies are already gone.
- **`describe('the sessions of the person who left')`**:
  - Sessions are cleared when the viewer's id changes to a different person. They are kept when the same id gets a refreshed viewer (for example a new email).
  - When two reads overlap and the older one resolves last, the newer read's result is kept.
  - A read still in flight for the previous person does not populate the next person's list.

## Relationships
- `src/modules/account/stores/sessions.ts`: the store under test (`fetchSessions`, `revokeSession`, `sessions`).
- `src/infrastructure/http/index.ts`: `orvalMutator` is mocked. Tests also use it to inspect calls and to override single calls with `mockImplementationOnce`.
- `tests/support/stub.ts`: `asStub` builds partial `SessionViewer` objects.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates fixtures against the contract for the given method and URL.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at import time, before the mock and tests.

## Notes
- The file also imports `useSessionStore` and `SessionViewer` from `@/infrastructure/session.ts`. `setViewer` drives the viewer changes that the store reacts to.
- Pinia is reset in `beforeEach` with `setActivePinia(createPinia())`, along with `vi.clearAllMocks()`.
- The race tests use `Promise.withResolvers` and `mockImplementationOnce` to control the order in which reads resolve.
- Viewer-change tests wait with `nextTick()` or `flushPromises()` so the store's reaction to `setViewer` can run before asserting.
=======
Unit tests for the account device-sessions store (`useAccountSessionsStore`). They cover listing sessions, revoking one, and keeping the list correct when the signed-in person changes or reads overlap. Only the HTTP transport is mocked, and answers are keyed by request URL, the same pattern as `profile.spec.ts`.

## Key elements
- **`responses`**: a map of `"METHOD /url"` to a canned answer. It is reset in `beforeEach` to a `GET /account/sessions` list holding session `s1` and a `DELETE /account/sessions/s1` that returns `undefined`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a mock. The mock builds the key from method and URL, then returns the matching entry from `responses` run through `parseOrvalFixture`.
- **`aSession(id)`**: builds a session with `current: true` and the `createdAt` and `expiration` dates the contract requires.
- **`requestedUrls()`**: lists every URL passed to the mocked transport, in call order.
- **`person(id)`**: builds a stub `SessionViewer` via `asStub`.
- **`listOf(id)`**: builds a parsed list answer holding one session with that id.
- **`describe('useAccountSessionsStore')`**:
  - `revokeSession` reloads the list afterwards. The expected request order is list, delete, list.
  - `revokeSession('s1', { current: true })` does not reload, because the caller's cookies are already gone. The expected order is list, delete.
- **`describe('the sessions of the person who left')`**:
  - Sessions are cleared when a different viewer id is set. They are kept when the same id gets a refreshed viewer, for example a changed email.
  - When two reads overlap and the older one resolves last, the newer read's result is kept.
  - A read still in flight for the previous person is discarded, so it does not fill the next person's list.

## Relationships
- `src/modules/account/stores/sessions.ts` is the store under test. The tests use `fetchSessions`, `revokeSession` and `sessions`.
- `src/infrastructure/http/index.ts` supplies `orvalMutator`, which is mocked. The tests assert on its calls and use `mockImplementationOnce` to control response timing.
- `tests/support/stub.ts` supplies `asStub`, used to build partial `SessionViewer` objects.
- `tests/support/unit/orval-fixture-schema.ts` supplies `parseOrvalFixture`. Both the mocked transport and `listOf` use it to validate fixtures against the API contract by method and URL.
- `tests/support/unit/wire-modules.ts` supplies `wireModulesIntoCore`. It is called at module load, before the tests run.

## Notes
- `useSessionStore` and the `SessionViewer` type come from `@/infrastructure/session.ts`. `setViewer` is used to simulate sign-in and user changes.
- `beforeEach` creates a fresh Pinia and clears mocks, so each test starts with the default `responses`.
- The race tests use `Promise.withResolvers` to settle reads in a chosen order. They are written as returned promise chains, not `async`/`await`.
- The viewer-change tests rely on `nextTick()` so the store can react to the viewer change before asserting.
>>>>>>> core
