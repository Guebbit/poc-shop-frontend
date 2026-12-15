---
source: src/modules/orders/tests/purchase-holds-store.spec.ts
source_sha256: 5aa1d24cbb53f7824c2060acecada51e0737f73f52cfab2254c71fc6d4460bba
context_sha256: e4711812ea1bfdba69e5b8bfae62770a6e2ddccf4fa9ae1a83a5dfdfe179fd9e
generated_at: 2026-12-14T12:01:29.119799+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/purchase-holds-store.spec.ts

## Purpose
Vitest unit tests for `usePurchaseHoldsStore`, the Pinia store behind the held-accounts list. They cover how the store loads a page with its filters, how placing and lifting a hold reload the data, how write failures are handled, and how the store reacts when the signed-in viewer changes.

## Key elements
- **`vi.mock('@api', ...)`**: keeps the real `@api` module and replaces `listPurchaseHolds`, `placePurchaseHold` and `liftPurchaseHold` with `vi.fn()` mocks.
- **`ACCOUNT`**: a fixed `HeldAccount` fixture (`u1`, `ada@example.com`, `ada`).
- **`answer(totalPages = 1)`**: builds a `HeldAccountsResponse` with one item and page meta (page 1, pageSize 10).
- **`beforeEach`**: installs a fresh Pinia and resets each API mock to resolve with the fixture.
- **`person(id)`**: builds a stubbed `SessionViewer` with `asStub`.
- **`describe('the held-accounts store')`** has four tests:
  - `load()` calls `listPurchaseHolds` with `{ page, pageSize: 10, review }`. It then stores `items` and `pageTotal`, and `loading` ends up `false`.
  - `placeHold(id, { until, note })` calls `placePurchaseHold` with the same arguments, then reloads the list (two list calls in total).
  - `liftHold(id)` calls `liftPurchaseHold`, then reloads the list (two list calls in total). A code comment says this refresh covers the page and the badge's own count of what is still flagged.
  - A rejected `liftHold` rejects to the caller and leaves `items` unchanged.
- **`describe('the held accounts of the person who left')`** has one test. It checks that a viewer change clears `items`, but `filters` and `pageCurrent` stay as they were.

## Relationships
- Tests `usePurchaseHoldsStore` from `src/modules/orders/purchase-holds-store.ts`, using its `filters`, `pageCurrent`, `pageTotal`, `items`, `loading`, `load`, `placeHold` and `liftHold`.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at import time, before the mocks and tests are set up.
- Uses `asStub` from `tests/support/stub.ts` to build partial `SessionViewer` objects.

## Notes
- The viewer-change test drives the store through the session store's `setViewer`. It shows the reset is keyed on the viewer's `id`. Calling `setViewer` with the same `id` (`'a'`) but a new email leaves `items` intact. Switching to `id` `'b'` empties `items`.
- The test title says the list "watches" the filter and page. Those values deliberately survive a viewer change.
- The viewer-change test awaits `nextTick()` after each `setViewer`, so the store's reaction to the viewer is asynchronous.
