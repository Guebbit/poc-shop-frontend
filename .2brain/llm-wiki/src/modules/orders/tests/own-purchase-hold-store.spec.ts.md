---
source: src/modules/orders/tests/own-purchase-hold-store.spec.ts
source_sha256: 9029db503e8d89fb1c2747b8fe45dc135e84d1f268ad69eba0892e77e4ef03b0
context_sha256: 06c2bd73c6f50cd02422f5f6c4656ff5af9ed0dbb11749553cbf9539bff11261
generated_at: 2026-12-14T12:01:00.466842+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/own-purchase-hold-store.spec.ts

## Purpose
Vitest spec for `useOwnPurchaseHoldStore`, the Pinia store that holds the buyer's own purchase hold. The hold comes from the `purchaseHold` member of the `GET /account` response. The tests check three things: the hold is kept while the account answer carries one, it is absent when the answer has none, and a forced load re-reads the account. They also check that the hold is dropped when the signed-in person changes.

## Key elements
- `wireModulesIntoCore()`: called at module level, before the tests run, to wire modules into core.
- `HOLD`: fixture with `until`, `reason: 'staff'`, `note: 'Write to us.'` and `setAt`.
- `asked`, `answer`, `gate`: per-test mutable state.
  - `asked` counts `GET /account` calls.
  - `answer` is merged over a base account body (id `u1`, email, username, abilities, activity).
  - `gate` is an optional promise that delays the response until it settles.
- `beforeEach`: sets a fresh Pinia and clears `queryClient`. It resets `asked`, `answer` and `gate`, then registers an MSW handler for `*/account` via `server.use`.
- `person(id)`: builds a stubbed `SessionViewer` with `asStub`.
- Test group "the buyer's own purchase hold":
  - keeps the hold the answer carries;
  - has `hold` undefined when the answer has none;
  - `load(true)` re-reads (`asked` is 2) and drops a hold the account no longer carries.
- Test group "the hold of the person who left":
  - A viewer update for the same id (`a`, new email) keeps the hold. Switching to viewer `b` clears it.
  - A `load()` still pending when the viewer changes never stores its result. The test releases `gate` after the switch and expects `hold` to be undefined.

## Relationships
- `src/modules/orders/own-purchase-hold-store.ts`: the unit under test (`useOwnPurchaseHoldStore`, with `load(force?)` and `hold`).
- `tests/support/stub.ts`: supplies `asStub`, used to build partial `SessionViewer` objects.
- `tests/support/unit/msw-server.ts`: supplies the shared MSW `server`, which the spec uses to stub `GET /account`.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore`.

## Notes
- The in-flight test uses `Promise.withResolvers` for `gate`. It calls `flushPromises()` so the request is on the wire before the viewer changes.
- The viewer-change tests await `nextTick()` after `setViewer`, so the store's reaction to session changes is asynchronous. It is presumably a watcher on the session viewer.
- The viewer is identified by `id`. A change of email alone counts as a refresh and does not clear the hold.
