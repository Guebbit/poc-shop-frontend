---
source: src/modules/account/tests/sessions.spec.ts
generated_at: 2026-12-19T11:15:33.277450+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/sessions.spec.ts

## Purpose
Unit tests for the device-sessions Pinia store (`useAccountSessionsStore`). They cover listing sessions, revoking one, and clearing or protecting the list when the signed-in person changes. Only the HTTP transport is mocked, and responses are keyed by request URL. This is the same pattern as `profile.spec.ts`.

## Key elements
- **`responses`**: a per-test map of `"METHOD /url"` to a response body. `beforeEach` resets it to a `GET /account/sessions` list with one session (`s1`) and a `DELETE /account/sessions/s1` that returns `undefined`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. It builds the key from method and URL, looks up `responses`, and returns the result through `parseOrvalFixture`.
- **`aSession(id)`**: builds a session fixture with `current: true` and the `createdAt` and `expiration` dates the contract requires.
- **`requestedUrls()`**: lists every URL passed to the mocked transport, in call order.
- **`person(id)`**: builds a stubbed `SessionViewer` with `id` and `email`, using `asStub`.
- **`listOf(id)`**: builds a parsed list response that holds one session with the given id.
- **`describe('useAccountSessionsStore')`**:
  - `revokeSession` reloads the list afterwards. The request order is list, delete, list.
  - `revokeSession('s1', { current: true })` does not reload, because the caller's cookies are already gone. The request order is list, delete.
- **`describe('the sessions of the person who left')`**:
  - Sessions are cleared when the viewer changes to a different id. They are kept when the same id gets a new email (a refresh).
  - When two overlapping `fetchSessions` calls resolve out of order, the newer read wins.
  - A read still in flight for person A is discarded if person B becomes the viewer before it resolves, so B's list stays empty.

## Relationships
- `src/modules/account/stores/sessions.ts`: the store under test, using `fetchSessions`, `revokeSession` and `sessions`.
- `src/infrastructure/http/index.ts`: `orvalMutator` is mocked here and its calls are inspected.
- `tests/support/stub.ts`: `asStub` builds partial viewer objects.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` checks mocked responses against the API contract.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at import time to set up module wiring.

## Notes
- The tests use promise chains and return the promise instead of using `async`/`await`.
- The out-of-order tests control timing with `Promise.withResolvers` and `mockImplementationOnce`. These override the URL-keyed `responses` map for those calls.
- `setActivePinia(createPinia())` and `vi.clearAllMocks()` run before each test, so store state does not leak between tests.
- The viewer changes are driven through `useSessionStore().setViewer` from `@/infrastructure/session.ts`, which is imported alongside the `SessionViewer` type.
