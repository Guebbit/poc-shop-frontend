---
source: src/modules/inventory/tests/stock-board.spec.ts
source_sha256: 45ddaff415e0104e4435cf0dd56e0baa2aa3410156cb235abdd1e25f9197bc31
context_sha256: 483700ac2d3b649ad1f79677a92384412d0db9c2b02b84f9d59452761c118fa5
generated_at: 2026-12-14T11:20:47.464439+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/stock-board.spec.ts

## Purpose
Vitest component spec for `StockBoard.vue`. It covers the preorder (backorder) columns, the permission-gated backorder-limit control, and how the board behaves when loading stock levels fails.

## Key elements
- `mountBoard(rows, abilities)`: local helper that does the following:
  - Signs in a fake admin viewer and sets tenant abilities from `[action, subject]` pairs.
  - Spies on `inventory.fetchLevels` so it fills `levels` and `levelsTotal` with the given rows.
  - Mounts `StockBoard` with vuetify, i18n and a memory-history router.
- `beforeEach`: installs a fresh Pinia and loads the `en` locale.
- `describe('StockBoard preorder columns')`:
  - Shows each row's backorder limit and backordered count, plus the "Backorder limit" header text.
  - Shows the `level-backorder-limit` button only when the viewer has `update` on `StockLevel`. A read-only viewer does not get it.
  - Clicking the button on the second row opens `BackorderLimitDialog` with `level.productId === 'p2'`.
- `describe('StockBoard a failed load')`:
  - If a later read fails (triggered by toggling the `levels-low-only` checkbox), the existing rows stay. No `levels-load-failed` panel appears, because a toast reports the error instead.
  - If the first load fails and there are no rows, the `levels-load-failed` panel appears. Clicking `levels-load-retry` reads again, and the panel is replaced by the rows (`fetchLevels` called twice).

## Relationships
- `src/modules/inventory/components/StockBoard.vue`: the component under test, mounted in every case.
- `src/modules/inventory/components/BackorderLimitDialog.vue`: found with `findComponent` to check its `level` prop.
- `src/modules/inventory/store.ts`: `useInventoryStore`; `fetchLevels` is spied on and `levels` / `levelsTotal` are set directly.
- `src/modules/inventory/tests/inventory-fixtures.ts`: `aLevel()` builds `InventoryLevel` rows, and accepts overrides such as `backorderLimit`, `backordered`, `productId` and `title`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load.
- `tests/support/unit/fake-session.ts`: `signInForTest()` sets up the session.

## Notes
- Assertions use `data-test` selectors: `level-row`, `level-backorder-limit`, `levels-low-only`, `levels-load-failed` and `levels-load-retry`.
- The permission test calls `setActivePinia(createPinia())` between mounting the reader and the writer. This gives the writer a fresh store and session.
- The retry test does not use `mountBoard`. It repeats the setup inline so the spy can reject once and then succeed.
- In the failed-later-read test, the read mock is cleared before it is made to reject, so the call count of 1 covers only the filter-triggered read.
