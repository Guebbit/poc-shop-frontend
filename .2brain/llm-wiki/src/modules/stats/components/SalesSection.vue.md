---
source: src/modules/stats/components/SalesSection.vue
source_sha256: 35a761131cfc76b8aec2f090ec0d93e204038b661004e726b428857b39d66f74
context_sha256: e6e3fab1791e1acadf57adaad1d4a05a74e45b3e2caa49f06965e9d6136cf03f
generated_at: 2026-12-14T12:50:15.604154+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/components/SalesSection.vue

## Purpose
Renders the sales block of the stats dashboard, with one group per currency. Each group has headline cards that compare against the previous period, two over-time charts (total sales and orders), and a revenue table with CSV export. It is presentational: it formats figures the API already computed and does no sums of its own.

## Key elements
- **Component name**: a separate plain `<script>` block sets `name: 'SalesSection'`, because `<script setup>` can't declare a name. The name is used by devtools and `<KeepAlive>`.
- **`props.sales`** (optional `SalesStats`): the response of `GET /stats/sales`. Before the first load it is undefined.
- **`CARD_FIELDS`**: the six cards, in row order: total sales, net sales, orders, average order value, net units and refunds. Each entry has a field key, an i18n title and a flag for money formatting.
- **`figureNumber`**: converts a figure (money text or count) to a number. It is used only for the percent-change calculation.
- **`groups`** (computed): maps each currency group to `{ group, cards, charts }`. Each card has a title, a formatted value and a subtitle.
- **`changeText`**: builds the card subtitle from a change fraction. It returns the "none" text when the change is undefined and the "flat" text when `isFlat` is true. Otherwise it returns a signed percentage in a "vs previous" sentence.
- **`chartsOf`**: builds two `ChartModel`s per currency, using bucket labels from `formatBucketStart` with the period's time zone (default `UTC`) and interval (default `day`).
  - `sales` is a bar series of `totalSales`, with the currency as the y-axis title.
  - `orders` is a line series of order counts, on a separate axis because counts and money do not share one.
- **`COLUMNS`**: the revenue table columns: orders, gross, reversals, net, taxes, shipping and total.
- **`downloadRevenue`**: builds a CSV with `toCsv` and saves it as `revenue-<currency>.csv` through `downloadBlob`. It uses the same period labels as the screen.
- **Template**:
  - A section with a heading and an empty-state message shown when there is no data.
  - Per currency, a `CardMaterialStat` for each card, two `ChartWithTable`s, a CSV button and a `v-table` of revenue buckets.
  - A footnote.
  - `data-test` hooks: `stats-sales`, `sales-empty`, `sales-currency`, `sales-cards`, `card-<key>`, `revenue-csv`, `revenue-table` and `sales-note`.

## Relationships
- **`src/modules/stats/domain/index.ts`** (with `chart.ts`, `csv.ts` and `figures.ts` behind it): supplies `percentChange`, `isFlat`, `toCsv` and the `ChartModel` type.
- **`src/modules/stats/bucket-label.ts`**: `formatBucketStart` turns bucket start values into period labels.
- **`src/modules/stats/components/ChartWithTable.vue`**: renders each chart with its data table. It is given `kind="xy"`, a label title and a file name (`total-sales-<currency>` or `orders-<currency>`).
- **`src/modules/stats/views/StatsDashboard.vue`**: the parent view. It passes `sales`, as implied by the prop's role.
- **`src/modules/stats/tests/sections.spec.ts`**: a test file that exercises the section.
- **`src/modules/stats/index.ts`**: the module entry.
- **External UI**: `CardMaterialStat`, the `vFocusableScroll` directive, the formatters `formatCurrency` and `formatPercent`, `downloadBlob` from `@guebbit/js-toolkit` and the Vuetify `v-table`, `v-btn` and `v-spacer`.

## Notes
- Money amounts are strings. `Number(...)` is applied only at two boundaries: the chart values and the percent-change inputs. Nothing is summed after that, and the table and CSV use the original strings.
- Each currency is kept separate. Charts, the table and the CSV are per currency.
- In the revenue table, `orders` is shown as a plain count and every other column goes through `formatCurrency`.
- The CSV rows use the raw `figures` values, not the formatted ones.
