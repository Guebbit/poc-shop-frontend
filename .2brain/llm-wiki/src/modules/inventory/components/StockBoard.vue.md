---
source: src/modules/inventory/components/StockBoard.vue
source_sha256: 8d80dbc26d9789537d5f07accc4f99554cf31bdc906b30f68031876788268ebb
context_sha256: d6cf1aa5da395b0a6a7d8fbf94de57ef1760a2604407c5564b40cba1157f184e
generated_at: 2026-12-14T11:15:18.091293+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/StockBoard.vue

## Purpose
The "stock board" tab of the inventory page. It shows current shelf counts, one row per product, with on-hand, reserved, available, backorder limit and backordered figures. It can be filtered to low-availability products only. It reads from the inventory store directly. Its history button only emits an event, because the parent view owns jumping the ledger to that product.

## Key elements
- **Dual script blocks**: a plain `<script>` sets `name: 'StockBoard'` for devtools and `<KeepAlive>`, because `<script setup>` can't declare a name.
- **`emit('history', productId)`**: the only declared event. It fires when a row's history button is pressed.
- **`levels`, `levelsTotal`, `loading`**: taken from `useInventoryStore` via `storeToRefs`.
- **`levelHeaders`**: a computed list of localized column headers. The last column, `history`, is `synthetic` and has no title.
- **`levelsPage`, `filters`, `lowOnly`**: page state and the single filter. `lowOnly` is a computed boolean over `filters.lowOnly`. Turning it off resets `filters` to `{}`.
- **`useListUrlState`**: syncs the page and the `lowOnly` boolean to the URL with the prefix `levels`.
- **`PAGE_SIZE`**: fixed at 10. `levelsPageTotal` is `ceil(levelsTotal / PAGE_SIZE)`.
- **`loadLevels` / `loadBoard`**: `loadLevels` calls `inventoryStore.fetchLevels` with the page, page size, and `lowOnly` (sent as `undefined` when off). `loadBoard` clears `loadFailed`, calls `loadLevels`, and on error sets `loadFailed` and calls `onAmbientError`, which shows a toast.
- **`editLimit(level)`**: stores the row in `limitRow` and opens the backorder-limit dialog.
- **Watchers and lifecycle**:
  - `watch(lowOnly, syncUrl)` syncs the URL when the switch changes.
  - `watch([levelsPage, lowOnly], loadBoard)` reloads when either changes.
  - `onMounted(loadBoard)` does the first load.
- **Template**:
  - A header row with a `v-switch` for low-only and a total-items status.
  - A `ListEmptyState` with a retry button, shown when the load failed and there are no rows.
  - A `DataTable` with custom cells for `available`, `backorderLimit` and `history`.
  - A `BackorderLimitDialog` and a `ListPagination`.

## Relationships
- **`src/modules/inventory/store.ts`**: `useInventoryStore` supplies `levels`, `levelsTotal` and `loading`, and `fetchLevels` does the loading.
- **`src/modules/inventory/components/BackorderLimitDialog.vue`**: rendered with `v-model="limitOpen"` and `:level="limitRow"`. It is only mounted once a row has been chosen (`v-if="limitRow"`).
- **`src/modules/inventory/views/InventoryLedger.vue`**: the parent view. It handles the `history` event to jump the ledger below to that product. The `levels-*` URL prefix keeps this board's keys apart from the ledger's `movements-*` keys on the same screen.
- **`src/modules/inventory/tests/stock-board.spec.ts`**: the spec for this component. The template carries `data-test` hooks such as `levels-low-only`, `levels-load-failed`, `level-history` and `board-pagination`.
- **`src/modules/inventory/index.ts`** and **`src/infrastructure/utils/logger.ts`**: they are graph neighbors, but this file's visible code doesn't use either directly.

## Notes
- The backorder-limit edit button only shows when `session.can('update', 'StockLevel')`. A manager who can only read stock sees the numbers without it.
- A `null` or `undefined` `backorderLimit` displays as the localized "unlimited" text.
- The load-failed empty state shows only when the last load failed, nothing is loading, and there are no rows. If a failure happens while rows are already showing, the user only gets the toast.
- Row action buttons use `useTouchFriendlySize` to get larger touch targets on small screens.
- Errors are shown as ambient toasts because these background reads have no form to host an inline error.
