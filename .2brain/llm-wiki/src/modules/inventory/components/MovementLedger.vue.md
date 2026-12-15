---
source: src/modules/inventory/components/MovementLedger.vue
source_sha256: 8a2a1bc6afebae0ab3dee801995c6e2a386f920da6ae5a723d58e6e8d7e7cb1d
context_sha256: 0b7ea4050f1ecd89f439e37ff8cd8eafe48819248e67ead8b3b3a4786bf6c13b
generated_at: 2026-12-14T11:14:31.661233+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/MovementLedger.vue

## Purpose
The "movement ledger" tab of the inventory screen. It lists every stock transition newest-first, filterable by product and reason and paginated. It also hosts the sweep action, which expires stale reservation holds. It reads and writes through `useInventoryStore` directly. Filters are local refs, and the ledger is re-fetched whenever they or the page change.

## Key elements
- **Named script block**: a plain `<script>` exports `name: 'MovementLedger'`. This gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`movementHeaders`**: computed, localized `DataTable` columns (when, product, on-hand, reserved, backordered, reason, reference, note). `product` is `synthetic`, since the row only carries a `productId`.
- **`filters`, `movementsProductId`, `movementsReason`, `movementsPage`**: local filter and page state. The two computed refs are get/set views onto `filters`.
- **`useListUrlState`**: syncs filters and page to the URL under the `movements-` prefix. The stock board on the same screen uses `levels-*`.
- **`useProductPicker` / `useProductPickerPin`**: a search-backed product filter. The pin keeps an externally set product id displayable even if it isn't in the current search page.
- **`productFilterOptions`, `reasonFilterOptions`, `productFilterChoice`, `reasonFilterChoice`**: select options, each with an "everything" row whose value is `null`. `useAnyFilterChoice` maps `null` on screen to `undefined` in the model.
- **`loadMovements` / `loadLedger`**: call `inventoryStore.fetchMovements` with page, `PAGE_SIZE` (10), product and reason. `loadLedger` clears and sets `loadFailed`, and passes errors to `useAmbientError`, which toasts them.
- **`loadMissingTitles` / `productTitle`**: use `useProductLines` (`loadProducts`, `productOf`) to batch-fetch only the product titles not yet in the dictionary. A title that can't be found falls back to showing the id. A failed title read is swallowed.
- **`signed`, `deltaClass`, `DELTA_CLASSES`**: format deltas as `+n`/`-n`/`0` and color them (muted for zero, `text-error` for negative, `text-success` for positive).
- **`focusProduct(productId)`**: exposed via `defineExpose`. Sets the product filter and resets to page 1, and is used for the stock board's history button.
- **Sweep state**: `useBlockingError` provides `sweepError`, `reportSweepError` and `clearSweepError`, so a sweep failure shows as one alert above the table instead of a toast. The sweep handler itself is beyond the visible part of the file. The imports (`useDialogStore`, `singleFlight`, `useSessionStore`, `addMessage`, `InlineErrorAlert`) indicate a confirm dialog, single-flight protection, an admin permission check and a toast.

## Relationships
- **`src/modules/inventory/store.ts`**: `useInventoryStore` supplies `movements`, `movementsTotal`, `loading` and `fetchMovements`. It also owns the sweep write.
- **`src/modules/inventory/composables/use-product-picker.ts`**: provides `useProductPicker` and `useProductPickerPin` for the product filter.
- **`src/modules/inventory/enums.ts`**: `StockMovementReason` supplies the reason filter options and the URL param whitelist.
- **`src/modules/inventory/views/InventoryLedger.vue`**: the view that hosts this component. `focusProduct` is exposed for the stock board's history button, which sits on the same screen.
- **`src/modules/inventory/tests/movement-ledger.spec.ts`**: the spec for this component.
- **`src/modules/inventory/index.ts`**: the inventory module's entry point. The imports don't show what it exports.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor, but no logger usage appears in the visible part of the file.

## Notes
- The "everything" filter rows use `null`, not `undefined`. Vuetify treats an `undefined` item value as "use the title", which would submit the translated label as the filter.
- `loadProducts` is forced, so only missing ids are passed to it. Passing known ids would refetch them.
- The sweep button is meant for admins only. The session store is asked for `sweep:StockLevel`, and the warehouse and manager roles read the ledger without the button.
- `DELTA_CLASSES` is a top-level const so the Tailwind lint can read the class strings.
- The product filter uses `POST /products/search` through the picker, not the products store's unpaged `listProducts()`, which only holds the first page.
