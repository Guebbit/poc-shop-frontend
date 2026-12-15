---
source: src/modules/stats/views/StatsProductSales.vue
source_sha256: 3ed2d1d593ce96ebc131dc1250f8bb3e2c1aa9897d97ebc3953715fc37c04430
context_sha256: a7e66e8616590322c57acdd5430af56edd07510c252d1c8311b7adfcc19c30f4
generated_at: 2026-12-14T12:55:37.949131+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/views/StatsProductSales.vue

## Purpose
Page showing one product's sales over time: units ordered (bars) and units reversed (line) per time bucket, with a link to the staff orders list filtered to that product and period. The period comes from the URL query (via `periodFromQuery`, defaulting per that helper) and is written back to the URL on each load, so reloads and shared links reproduce the same view.

## Key elements
- **Two script blocks**: a plain `<script>` exporting `name: 'StatsProductSalesPage'`, plus `<script setup>` for the logic.
- **`props.productId`**: product id from the route path.
- **`period`**: `ref<StatsPeriodChoice>` initialised from `periodFromQuery(route.query, new Date())`.
- **`load()`**: clears the previous error, calls `router.replace({ query: { ...period.value } })`, then `stats.loadProductSales(productId, period)`. Failures go to `reportLoadError`.
- **`applyPeriod(next)`**: sets `period` and calls `load()`. It is the handler for the form's `apply` event.
- **`productTitle`**: `productSeries.title`, falling back to the product id when there is no series title.
- **`chart`**: computed `ChartModel`. It has a bar series for ordered units and a line series for reversed units. Labels come from `formatBucketStart`, using the series' time zone and interval (falling back to `UTC` and the current period's interval).
- **`soldNothing`**: true when every bucket has zero ordered and zero reversed units. It controls a "sold nothing" message.
- **`ordersLink`**: link to the `SalesOrders` route with `productId`, `paidFrom` and `paidTo` query params. It is `undefined` when the route isn't registered.
- **Template**: back link to `StatsDashboard` (carrying the period), product title, optional "view orders" button, `StatsPeriodForm`, `InlineErrorAlert`, `ChartWithTable`, and a footnote.

## Relationships
- **`src/modules/stats/store.ts`**: `useStatsStore` supplies `productSeries` (via `storeToRefs`), `limits`, and the `loadProductSales` action.
- **`src/modules/stats/domain/index.ts`, `period.ts`, `chart.ts`**: provide `periodFromQuery` and the `StatsPeriodChoice` and `ChartModel` types.
- **`src/modules/stats/bucket-label.ts`**: `formatBucketStart` formats the chart labels.
- **`src/modules/stats/components/StatsPeriodForm.vue`**: edits the period. It receives `period` and `limits` and emits `apply`.
- **`src/modules/stats/components/ChartWithTable.vue`**: renders the chart and its table. It is used with `kind="xy"` and `file-name` `product-<id>`.
- **`src/modules/stats/tests/views.spec.ts`**: covers the view. The `data-test` attributes (`back-to-dashboard`, `product-title`, `view-orders`, `stats-load-error`, `sold-nothing`) are the hooks for that kind of testing.
- **`src/infrastructure/utils/logger.ts`**: it is a graph neighbor, but this file doesn't import it directly.

## Notes
- The orders link depends on the orders module being present in the build, so `view-orders` may be absent.
- The `router.replace` and `load` promises are deliberately discarded with `void`. Navigation errors are reported through `router.onError`, and `load` reports its own failures.
- The product title is whatever the orders froze, not the live catalogue name.
