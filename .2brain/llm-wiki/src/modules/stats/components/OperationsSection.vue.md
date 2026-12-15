---
source: src/modules/stats/components/OperationsSection.vue
source_sha256: 32749eae4f8fe55bc9d7aec69cb1468e862bae8e398561079a4f498cc4fe35ee
context_sha256: d89d70be1a348f99d0f0e1b8af72fbd770d254cfc14b4bd214531712d788622a
generated_at: 2026-12-14T12:49:44.516249+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/components/OperationsSection.vue

## Purpose
Renders the "Operations" block of the stats dashboard: cancellation, return and refund rates, customer counts (new vs. returning), awaiting-transfer and paid-not-shipped figures, and payment-mix pie charts. It only words and formats API data; it computes no statistics itself.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'OperationsSection'` (for devtools and `<KeepAlive>`), alongside `<script setup>`.
- **Props** (all optional): `paymentMix` (`GET /stats/payments`), `operations` (`/stats/operations`), `customers` (`/stats/customers`), `pipeline` (`/stats/pipeline`).
- **`mixCharts`** (computed): groups `paymentMix.rows` by currency and builds one `ChartModel` per currency. Each model has a title, labels of the form "method / provider" (both translated) and a single `bar`-kind series of payment counts.
- **Template cards** (`CardMaterialStat`), each rendered only if its data prop is present:
  - From `operations`: cancellation rate, returns rate, and one refund-rate card per currency.
  - From `customers`: total customers, and returning rate.
  - From `pipeline`: one awaiting-transfer card per currency, and paid-not-shipped.
- **Awaiting card subtitle**: shows count plus the nearest pay-by date when `nearestPayBy` is set, otherwise just the count. Both use pluralization by `count`.
- **Charts**: `ChartWithTable` is rendered per `mixCharts` entry with `kind="pie"` and `file-name="payments-mix"`.
- **Empty and footer text**: a `data-test="operations-empty"` message shows when neither `paymentMix` nor `operations` is provided. A footnote (`note-operations`) is always shown.

## Relationships
- Uses `src/modules/stats/components/ChartWithTable.vue` to render each payment-mix chart and its table.
- Imports the `ChartModel` type from the `src/modules/stats/domain/index.ts` barrel, and `src/modules/stats/domain/chart.ts` defines the chart model shape.
- Rendered by `src/modules/stats/views/StatsDashboard.vue`, which supplies the four data props. It is presumably exported through `src/modules/stats/index.ts`.
- Covered by `src/modules/stats/tests/sections.spec.ts`. The `data-test` attributes (`stats-operations`, `card-*`, `operations-empty`) are the hooks for it.
- Also depends on `CardMaterialStat` from `@/ui/organisms`, the formatters `formatCurrency`, `formatDate` and `formatPercent`, and the API types from `@types`.

## Notes
- Every card block is guarded independently, so partial data yields partial cards. The empty message checks only `paymentMix` and `operations`, so `customers` or `pipeline` alone still shows it.
- Chart `:key` is the chart title, which includes the currency.
- All text goes through vue-i18n under the `stats-page.*` keys, including dynamic ones such as `method-${method}`.
