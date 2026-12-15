---
source: src/modules/stock-alerts/views/StockAlerts.vue
source_sha256: b8f4c43817f0f7b830ba28c4c5ecefa4d65cc2ed9ede709a0cdaecdefe1fe108
context_sha256: cc005280fbd9ad7d0ff16320c1242d1dbb0c9693eeb40df1c62912d300e5dde9
generated_at: 2026-12-14T12:58:04.939194+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/views/StockAlerts.vue

## Purpose
Account page listing the shopper's open "notify me" (stock alert) requests. Each row shows the product title and a button to cancel the request. Answered requests no longer appear, because a request is used once.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'StockAlertsPage'`, so devtools and `<KeepAlive>` get a stable component name.
- **`items`, `loading`**: refs taken from the stock-alerts store with `storeToRefs`.
- **`fetchStockAlerts`, `cancel`**: the two store actions this page uses.
- **`titleOf`, `loadProducts`**: from `useProductLines()` (`@/modules/products`). The alerts list only holds product ids, so these resolve titles from the products store.
- **`useBlockingError()`**: gives `actionError`, `reportActionError` and `clearActionError`. This is the page's own error state, so a failed cancel doesn't remove the list.
- **`handleCancel(productId)`**: clears the action error and calls `cancel(productId)`. On success it toasts `stock-alerts-page.success-canceled` via `addMessage`. On failure it reports the error inline.
- **`onAmbientError`**: from `useAmbientError()`. It toasts failures of the background load.
- **`onMounted`**: calls `fetchStockAlerts()`, then `loadProducts` with the returned product ids (`requests ?? []`). Errors go to `onAmbientError`.
- **Template**:
  - A title.
  - An `InlineErrorAlert` bound to `actionError`.
  - An empty-state paragraph, shown when `items` is empty and `loading` is false.
  - Otherwise, a list of rows keyed by `productId`, each with a cancel `v-btn` that is disabled while `loading`.
  - `data-test` hooks: `stock-alerts-page`, `stock-alerts-error`, `stock-alerts-empty`, `stock-alert-row`, `stock-alert-cancel`.

## Relationships
- **`src/modules/stock-alerts/store.ts`** (`useStockAlertsStore`): the source of `items` and `loading`, and of the `fetchStockAlerts` and `cancel` actions. The page holds no data of its own.
- **`src/infrastructure/utils/logger.ts`**: the page doesn't import it. Any logging happens in the other modules it calls.
- **Other imports**:
  - `useNotificationsStore` from `@guebbit/vue-toolkit`, for toasts.
  - `vue-i18n`, for text.
  - `useProductLines` from `@/modules/products`.
  - `useBlockingError` and `useAmbientError` from infrastructure utils.
  - `InlineErrorAlert` from `@/ui/molecules`.

## Notes
- Errors are handled in two ways. Cancel failures show inline and block only the list actions. Load failures show as toasts, since there is no form to host an inline error.
- `loading` is shared, so any in-flight store call disables every cancel button.
- `handleCancel` doesn't remove the row itself. The list updates only through the store's `items`.
