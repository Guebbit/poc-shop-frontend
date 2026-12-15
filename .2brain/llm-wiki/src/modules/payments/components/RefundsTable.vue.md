---
source: src/modules/payments/components/RefundsTable.vue
source_sha256: 0194586d16a9be0758cf6c385a27360c759038bb0be7c1c69b67a47dd14ac42a
context_sha256: 5c71ea0a7d274bac0aabe6a051c1cb9c92e79f80094bb69952137d9050de5e08
generated_at: 2026-12-14T12:09:50.862252+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/RefundsTable.vue

## Purpose
The "Refunds" tab of the payments module. It lists one row per refund across all payments (`GET /payments/refunds`, newest first) with filtering and pagination. It is read-only: a refund is opened and settled on its payment. A failed refund shows the server's closed `failureReason`, which is staff-only data. The raw provider text stays in server logs.

## Key elements
- **Named script block**: a plain `<script>` exports `name: 'RefundsTable'`. This gives the SFC a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`filters`**: a `ref<RefundFilters>` holding `status`, `reason`, `orderId`, `createdFrom` and `createdTo`.
- **`usePagedTable(refundsTotal, fn)`**: provides `page`, `pageTotal`, `loadFailed` and `load`. The fetch callback calls `store.fetchRefundsPage` with the current filters.
  - `orderId` is trimmed, and an empty value becomes `undefined`.
  - Dates are converted with `startOfDayInstant` and `endOfDayInstant`.
- **`useListUrlState`**: syncs the filters and page to the URL under the `refunds` prefix. It exposes `sync` as `syncUrl`.
- **`useListSearch`**: provides `handleSearch` and `handleReset`. Both reset to the first page, call `load`, and call `syncUrl` through `onApplied`.
- **`statusOptions` / `reasonOptions`**: i18n-labelled select options, with an "any" entry (`value: null`) first.
- **`statusChoice` / `reasonChoice`**: models built with `useAnyFilterChoice` that bind the selects to `filters`.
- **`headers`**: columns for date, amount, status, reason, settled, provider ref and order. The order column is `synthetic`.
- **`orderLink`**: from `useOrderLink()`. It returns an order's page link, or nothing when the build has no `orders` module.
- **`STATUS_COLORS`**: maps refund status to a theme colour (pending → warning, succeeded → success, failed → error). It uses `satisfies Record<TRefundStatus, ThemeColor>`, so a new contract status fails the type check.
- **Template**:
  - A filter form with a status select, a reason select, an order-ID text field and two date fields, plus `ListSearchActions`.
  - A load-failed empty state with a retry button.
  - A plain empty state.
  - A `DataTable` with per-column slots.
  - `ListPagination`.

## Relationships
- `src/modules/payments/composables/use-paged-table.ts`: supplies the page, total-page count, load-failure flag and `load` used here.
- `src/modules/payments/store.ts`: `usePaymentsStore` supplies `refundsPage`, `refundsTotal` and `loading` (via `storeToRefs`) and the `fetchRefundsPage` action.
- `src/modules/payments/enums.ts`: `RefundStatus` and `RefundReason` supply the select options and the URL-state allowed values.
- `src/modules/payments/views/PaymentsList.vue`: the payments list view. The `refunds-` URL prefix exists because the payments tab keeps its own state in the same query string.
- `src/modules/payments/tests/payments-tables.spec.ts`: the spec for the payments tables. The `data-test` attributes in this component, such as `payments-refunds` and `refund-row`, are the likely hooks.
- `src/modules/payments/index.ts`: the module's entry point. The file itself doesn't show how it uses this component.
- Shared UI and infrastructure (outside the payments graph neighbors): `DataTable`, `ListEmptyState`, `ListPagination`, `ListSearchActions`, `useListSearch`, `useListUrlState`, `useAnyFilterChoice`, the formatters and day-range utils, and the order-link helper `useOrderLink`.

## Notes
- The load-failed state shows only when `loadFailed` is true, the page is empty and nothing is loading. Otherwise an empty page shows the plain empty state.
- A status cell can also show the failure reason (`failure-reason-<reason>`) and a "reversed on" date when `reversedAt` is set.
- Order IDs render as `router-link` only when `orderLink` returns a target. Otherwise they render as plain text.
- `providerRefundRef` falls back to `EMPTY_VALUE` when it is null or undefined.
