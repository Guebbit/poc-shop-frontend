---
source: src/modules/payments/components/PaymentsTable.vue
source_sha256: e2175b8a81bf4b1c4c45a51e0af9744949e729496737c1bac0e3e23e369d5385
context_sha256: a7cf8cd6717d36ee786f5cf556a8e7a28260d1e24d29a338440191a465af8bd0
generated_at: 2026-12-14T12:08:47.249984+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/PaymentsTable.vue

## Purpose
The "All" tab of the payments page. It lists every payment, with filtering and sorting done on the server (`POST /payments/search`). Filters are local component state rather than store state, so a second list on the same screen does not share them. Clicking a row emits `select` so the parent can open that payment's drawer.

## Key elements
- **Named `<script>` block**: sets `name: 'PaymentsTable'` for devtools and `<KeepAlive>`, because `<script setup>` cannot declare a name.
- **`emit('select', payment)`**: the only event. It fires when a row is opened.
- **`PaymentFilters` / `filters`**: a local `ref` that holds the form state. It covers display status, method, provider, created and received date ranges, amount min/max, order ID, reference, a disputed flag and `sort`. Dates are day strings. Amounts are text, so an empty box means "no bound" rather than 0.
- **`usePagedTable(paymentsTotal, fetcher)`**: returns `page`, `pageTotal`, `loadFailed` and `load`. The fetcher calls `store.fetchPaymentsPage` with the filters mapped to API params:
  - Dates go through `startOfDayInstant` and `endOfDayInstant`.
  - Amounts go through `boundOf(..., getCurrentLocale())`.
  - Text fields are trimmed, and an empty string becomes `undefined`.
  - `disputed` is sent only when it is checked.
  - `sort` goes through `sortTokensOf(..., PaymentSortItem)`.
- **`sortableKeys`**: derived from `PaymentSortItem` with `sortFieldsOf`.
- **`useListUrlState`**: syncs filters and page to the URL under the `payments` prefix. It declares each param's type or allowed values, using `PaymentDisplayStatus` and `PaymentMethodKind` for the enum params. Exposes `sync` as `syncUrl`.
- **`useListSearch`**: provides `handleSearch` (apply filters from page 1) and `handleReset` (clear all filters and reload). Both call `syncUrl` through `onApplied`.
- **`useServerSort`**: provides `sortBy`, which stores the sort in `filters.sort`. A header click re-runs `handleSearch`, which restarts from page 1.
- **`useRowSelect(paymentsPage, cb)`**: returns `selectedId`. It emits `select`, then resets so the same row can be opened again.
- **`statusOptions` / `statusChoice`, `methodOptions` / `methodChoice`**: select items with an "any" entry (`value: null`). `useAnyFilterChoice` maps `null` on screen to `undefined` in `filters`.
- **`headers`**: eight columns: date, amount, status, method, provider, order, email and refunded. All except date and amount are marked `synthetic: true`.
- **`orderLink`**: from `useOrderLink()`. It gives an order's page, or nothing when the build has no `orders` module.
- **Template**: a root `div[data-test="payments-all"]` holding a filter card with a `<form novalidate>` that submits to `handleSearch`. The grid has `v-select`s, `v-text-field`s, a disputed `v-checkbox`, date inputs and number inputs, each with a `data-test="filter-*"` attribute. The visible part of the template ends within this filter form. The file imports `DataTable`, `ListEmptyState`, `ListPagination`, `ListSearchActions`, `PaymentStatusChip`, `formatCurrency`, `formatDateTime`, `EMPTY_VALUE`, `compareDecimals` and the `TriangleAlert` icon. These are presumably used in the rest of the template.

## Relationships
- **`src/modules/payments/store.ts`**: `usePaymentsStore` supplies `paymentsPage`, `paymentsTotal` and `loading` (through `storeToRefs`) and the `fetchPaymentsPage` action.
- **`src/modules/payments/composables/use-paged-table.ts`**: handles paging and loading.
- **`src/modules/payments/composables/use-row-select.ts`**: handles row selection and the `select` emit.
- **`src/modules/payments/enums.ts`**: supplies `PaymentDisplayStatus`, `PaymentMethodKind` and `PaymentSortItem`, which drive the select options, the URL param validation and the sort tokens.
- **`src/modules/payments/components/PaymentStatusChip.vue`**: imported for rendering payment status.
- **`src/modules/payments/views/PaymentsList.vue`**: the page that hosts this tab and listens for `select`. The file content does not show this link, so it is inferred from the graph and the module comment.
- **`src/modules/payments/tests/payments-tables.spec.ts`**: tests the table. The `data-test` attributes are likely its hooks.
- **`src/modules/payments/index.ts`**: module entry point. The file content shows no interaction with it.

## Notes
- The URL prefix `payments` is deliberate: the refunds tab keeps its own state in the same query string, so the two must not collide.
- The date and amount filters are kept as typed text in the URL.
- Filtering and sorting happen server-side, not in the table.
- `load` runs on mount and on every page change.
