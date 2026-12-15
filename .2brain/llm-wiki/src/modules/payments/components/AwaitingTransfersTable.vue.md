---
source: src/modules/payments/components/AwaitingTransfersTable.vue
source_sha256: 1602d4c1c8a3fba4ef0d493deb1b66bd0bf089094b98164863bac3ac95045145
context_sha256: 6bd1cdaa35b2592147f287808677ff9582fe022121d7bff19ff8366b22a04f6b
generated_at: 2026-12-14T12:06:18.966604+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/AwaitingTransfersTable.vue

## Purpose
The "Awaiting transfer" tab of the payments list. It shows bank-transfer payments that are still owed, soonest `payBy` first. The server sorts and filters them through `GET /payments`. Each row shows the deadline, the RF reference the payer quotes, and the amount. Clicking a row asks the parent to open that payment's drawer, as the All tab does.

## Key elements
- **Named component block**: a separate `<script>` block sets `name: 'AwaitingTransfersTable'`, because `<script setup>` can't declare a name. The name is used by devtools and `<KeepAlive>`.
- **`select` emit**: emits `(event: 'select', payment: Payment)` when a row is opened.
- **Store slice**: `awaitingPage`, `awaitingTotal` and `loading` come from `usePaymentsStore()` through `storeToRefs`.
- **`usePagedTable(awaitingTotal, fetch)`**: provides `page`, `pageTotal`, `loadFailed` and `load`. The fetch callback calls `store.fetchAwaitingPage(pageNumber, pageSize)`. Per the file's comment, the read runs on mount and on every page change.
- **`selectedId = useRowSelect(awaitingPage, cb)`**: bound to the table with `v-model`. Picking a row emits `select`, and the selection is then forgotten so the row can be opened again.
- **`headers`**: a computed list of five i18n-titled columns: `payBy`, `reference`, `amount`, `orderNumber` and `email`. All are marked `synthetic: true`. The server fixes the order, so none sorts.
- **`orderLink = useOrderLink()`**: returns an order's page link, or nothing when the build ships no `orders` module.
- **Template states**, in order:
  - A hint paragraph is always shown.
  - A `ListEmptyState` with a retry button (`load`) appears when `loadFailed`, the page is empty and `loading` is false.
  - A plain `v-empty-state` appears when the page is empty and not loading.
  - Otherwise a `DataTable` renders the rows, followed by `ListPagination` bound to `page` and `pageTotal`.

## Relationships
- `src/modules/payments/store.ts`: supplies the awaiting page, total and loading flag, and `fetchAwaitingPage`.
- `src/modules/payments/composables/use-paged-table.ts`: handles paging, load-failure state and loading on mount and page change.
- `src/modules/payments/composables/use-row-select.ts`: turns a row selection into a one-shot `select` emit.
- `src/modules/payments/views/PaymentsList.vue`: the parent view. It presumably listens for `select` to open the drawer. This is inferred from the emit and the comments, since the parent isn't shown.
- `src/modules/payments/tests/payments-tables.spec.ts`: a test file for the payments tables. The `data-test` hooks here (`payments-awaiting`, `awaiting-load-failed`, `awaiting-load-retry`, `awaiting-row`, `awaiting-order-link`) exist for such tests.
- `src/modules/payments/index.ts`: a module neighbor, with no interaction visible in this file.

## Notes
- Missing values render as `EMPTY_VALUE`. This applies to `nextAction.payBy`, `nextAction.reference` and `email`.
- The order column falls back to `orderId` when `orderNumber` is missing. It renders a `router-link` only when `orderLink(item.orderId)` returns a target, and otherwise renders a plain `span`. The link uses `@click.stop`, so following it doesn't also open the drawer.
- The error state shows only when the page is empty, so a failed reload doesn't hide rows already loaded.
