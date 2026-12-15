---
source: src/modules/stats/components/ChartWithTable.vue
source_sha256: 424c650c4c25b6adc2f554c9c51845028c79e510944ed2ebef1152af7601a497
context_sha256: ac9a8776f8c5d873f31164544b935b4299ec1c59723d18a861cede4ba7cae8bc
generated_at: 2026-12-14T12:49:15.850324+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/components/ChartWithTable.vue

## Purpose
Renders one chart block for the stats module: a Mermaid picture, a toggle that swaps the picture for an accessible table, and a client-side CSV download. The picture, the table and the CSV are all derived from a single `ChartModel`.

## Key elements
- **Component name block**: a separate `<script>` block exports `name: 'ChartWithTable'`. This gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **Props**:
  - `chart: ChartModel`: the data.
  - `kind: 'xy' | 'pie'`: bars and lines over labels, or shares of a whole.
  - `labelTitle: string`: the title of the first table column.
  - `fileName: string`: the CSV file name, without extension.
- **`asTable`**: a `ref(false)` that decides whether the table replaces the picture.
- **`definition`**: a computed Mermaid source. It uses `pieChartSource` for `pie` and `xyChartSource` otherwise.
- **`table`**: a computed `{ header, rows }` from `chartTable(chart, labelTitle)`.
- **`hasData`**: true when `chart.labels.length > 0`.
- **`downloadCsv`**: builds the CSV with `toCsv(header, rows)` and saves it as `<fileName>.csv` (`text/csv`) through `downloadBlob` from `@guebbit/js-toolkit`.
- **Template**:
  - A `<section>` labelled by the chart title (`data-test="chart-block"`) with an `<h3>` title.
  - A toggle button (`chart-toggle`, sets `aria-pressed`) and a CSV button (`chart-csv`). Both render only when there is data.
  - An empty-state message (`chart-empty`) when there is no data.
  - A `v-table` (`chart-table`) when `asTable` is set. It has an `sr-only` caption, column headers with `scope="col"`, and the first cell of each row as a `<th scope="row">`.
  - Otherwise, `<MermaidChart>`.

## Relationships
- **`MermaidChart.vue`**: the child that draws `definition`. It receives the chart title as its `label`.
- **`../domain`** (`chart.ts`, `csv.ts`, `mermaid.ts`, re-exported by `index.ts`):
  - supplies `ChartModel`;
  - `chartTable` comes from `chart.ts`;
  - `toCsv` comes from `csv.ts`;
  - `pieChartSource` and `xyChartSource` come from `mermaid.ts`.
- **`OperationsSection.vue`, `ProductsSection.vue`, `SalesSection.vue`, `StatsProductSales.vue`**: sit alongside this component in the stats graph and are its likely consumers. They aren't visible in this file.
- **`src/modules/stats/tests/chart-with-table.spec.ts`**: the test file for this component. The `data-test` attributes are the likely hooks.
- **`src/modules/stats/index.ts`**: the module entry point in the graph.
- **`@/ui/directives/focusable-scroll`**: provides `vFocusableScroll`, applied to the table and given the chart title.

## Notes
- The table is the accessible alternative to the drawn chart. It is also the source of the CSV, so the CSV matches what is on screen.
- The CSV is built in the browser. The component's comment says an aggregate has no personal data, so no server route is needed.
- An empty chart (no labels) shows an empty state, not a blank frame, and both buttons are hidden.
- Display strings use vue-i18n keys under `stats-page.*` (`show-chart`, `show-table`, `download-csv`, `no-data`).
- The toggle icon is `ChartColumn` or `Table2`, depending on `asTable`. The download icon is `Download`. All come from `lucide-vue-next`.
