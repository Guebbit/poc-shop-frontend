---
source: src/modules/stats/views/StatsProductSales.vue
source_sha256: 7a2bbb5c38d4ed171ea42dee2b94e4477108ebe1b8d9fa84e17a97f3f4221236
context_sha256: a7e66e8616590322c57acdd5430af56edd07510c252d1c8311b7adfcc19c30f4
generated_at: 2026-12-19T11:47:44.088467+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/views/StatsProductSales.vue

## Purpose
A page that shows one product's sales over time. For each time bucket it plots units ordered (bars) and units reversed (a line), with a link to the staff orders list filtered to that product and period. The period comes from the URL query, which the dashboard supplies. Otherwise it defaults to the shop's last 30 days.

## Key elements
- **Component name block**: a plain `<script>` block that sets `name: 'StatsProductSalesPage'`, because `<script setup>` can't declare a name.
- **`props.productId`**: the product id from the route path.
- **`period`**: a `ref<StatsPeriodChoice>` that stays unset until the shop has reported what "today" is. The template shows a progress bar until it is set.
- **`load(next)`**:
  - Sets `period` and clears any load error.
  - Calls `router.replace` to write the period into the query, so reloads and shared links show the same view.
  - Calls `stats.loadProductSales(productId, next)`, and passes any failure to `reportLoadError`.
- **`productTitle`**: the series' `title` (the product name as the orders froze it), or the `productId` if the product sold nothing in the period.
- **`chart`**: a computed `ChartModel`.
  - Labels come from `formatBucketStart`, using the series' time zone and interval. The fallbacks are `UTC` and `period.interval` (or `day`).
  - It has two series: `unitsOrdered` as `bar` and `unitsReversed` as `line`.
  - The titles and series names come from i18n keys.
- **`soldNothing`**: true when every bucket has zero ordered and zero reversed units. It controls the "sold nothing" message.
- **`ordersLink`**: uses `linkIfRouted` to build a `SalesOrders` link with `productId`, `paidFrom` and `paidTo`. It is `undefined` when the build has no orders module, and the "view orders" button is then hidden.
- **`onMounted`**: awaits `loadShop()`, then calls `load(periodFromQuery(route.query, shopToday(new Date(), shopTimeZone.value)))`.

## Relationships
- **`src/modules/stats/store.ts`**: `useStatsStore` supplies `loadProductSales`, `productSeries` (read via `storeToRefs`) and the limits passed to the period form.
- **`src/modules/stats/domain/`** (`index.ts`, `period.ts`, `chart.ts`): `periodFromQuery` parses the period, and the `StatsPeriodChoice` and `ChartModel` types come from here.
- **`src/modules/stats/bucket-label.ts`**: `formatBucketStart` formats the chart labels.
- **`src/modules/stats/components/StatsPeriodForm.vue`**: edits the period. It receives `period` and the store's limits, and its `apply` event calls `load`.
- **`src/modules/stats/components/ChartWithTable.vue`**: renders the `chart` as an `xy` chart plus a table. The export file name is `product-<productId>`.
- **`src/modules/stats/tests/views.spec.ts`**: the view's tests. The template has `data-test` hooks such as `back-to-dashboard`, `product-title`, `view-orders`, `stats-load-error` and `sold-nothing`.
- **`src/infrastructure/utils/logger.ts`**: it is a graph neighbor, but this file doesn't import it.

## Notes
- `router.replace` and `loadShop().then(...)` are intentionally fire-and-forget (`void`, with eslint suppressions). The comments say vue-router reports failed navigations through `router.onError`, and that `loadShop` never rejects.
- The page content is rendered only once `period` is set.
- The load error is held by `useBlockingError` and shown by `InlineErrorAlert`. The links to `SalesOrders` and back to `StatsDashboard` are built with `linkIfRouted` and `routerLinkI18n`. The back link carries the current period in its query.
