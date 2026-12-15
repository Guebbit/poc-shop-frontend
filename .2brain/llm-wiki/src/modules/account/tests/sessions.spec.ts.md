---
source: src/modules/account/tests/sessions.spec.ts
generated_at: 2026-12-14T10:31:13.424410+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/sessions.spec.ts

## Purpose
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
