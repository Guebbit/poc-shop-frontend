---
source: src/modules/stats/domain/chart.ts
source_sha256: 523e1f45350c3d296d7223c50ac26690cd1d0fe5c0644da60c810a4e72895067
context_sha256: 2937eb58635397c9c8bf804aaeea2e9e266129148b8f33e960b6bc25b1eb5b34
generated_at: 2026-12-14T12:50:51.343724+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/chart.ts

## Purpose
Defines the single data shape that every stats chart is drawn from and that every "show as table" view and CSV export is built from. Because the picture, the table and the file all derive from one labelled set of numeric series, they cannot disagree.

## Key elements
- `ChartSeries` (interface): one drawn series with a `name` (legend and column title), `values` (one number per label, in order) and `kind` (`'bar'` or `'line'`, relevant to xy charts only).
- `ChartModel` (interface): a chart's data. It has a `title`, `labels` (the x-axis, or a pie's slices), `series`, and an optional `yTitle` (the y-axis title, xy charts only).
- `chartTable(chart, labelTitle)`: converts a `ChartModel` into `{ header, rows }`. The header is `[labelTitle, ...series names]`. Each row is `[label, ...one value per series at that label's index]`. Rows are typed as `CsvCell[][]`.

## Relationships
- The neighbor files are likely consumers of this model and of `chartTable`: `ChartWithTable.vue`, the section components (`OperationsSection.vue`, `ProductsSection.vue`, `SalesSection.vue`), `StatsProductSales.vue`, `mermaid.ts` and `index.ts`. Their contents are not shown here.
- `chart-with-table.spec.ts` and `domain.spec.ts` are the related tests.

## Notes
- A pie chart reads only the first series (per the `series` doc comment).
- `chartTable` does no length checking. If a series has fewer values than there are labels, `values[index]` is `undefined` in that row.
