---
source: src/modules/stats/domain/mermaid.ts
generated_at: 2026-12-19T11:46:28.885390+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/mermaid.ts

## Purpose
Converts a `ChartModel` into Mermaid diagram source text (`xychart-beta` and `pie`). Because Mermaid parses a mini-language and labels may be shop-owner-typed strings (product or category titles), every label is sanitised before being placed in quotes. Mermaid running at `securityLevel: 'strict'` is the second line of defence.

## Key elements
- **`safeLabel(text)`**: Reduces a label to an allow-list: letters and numbers of any script (`\p{L}`, `\p{N}`), spaces, and the characters `. , : / & + ( ) ' · -`. Every other character becomes a space. Whitespace runs collapse, the result is trimmed, and it is cut to 32 characters, with `…` as the last character if truncated. The result never contains a quote or a line break.
- **`MAX_LABEL_LENGTH`** (private, 32): Cap on label length, because Mermaid does not wrap axis text.
- **`plotted(value)`** (private): Rounds to at most 2 decimals and returns `0` for non-finite values.
- **`xyChartSource(chart)`**: Builds `xychart-beta` source with a quoted title, an x-axis from `chart.labels`, a y-axis from `chart.yTitle` (empty string if absent), and one line per series. Each series line starts with its `kind` (bar or line) and keeps declaration order.
- **`pieChartSource(chart)`**: Builds a `pie showData` chart from the first series only. Slices whose value is not greater than 0 are dropped, because Mermaid rejects them and a zero slice draws nothing.

## Relationships
- Part of the stats domain module. `src/modules/stats/domain/chart.ts` is a graph neighbour, and this file takes its `ChartModel` type from `./chart.ts` (title, labels, `yTitle` and series with `kind` and `values`).
- `src/modules/stats/domain/index.ts` is a neighbour in the dependency graph.
- `src/modules/stats/components/ChartWithTable.vue`, `scripts/lighthouse/evaluate.ts` and `src/modules/stats/tests/domain.spec.ts` are also linked to this file in the graph. The file content does not show how they use it.

## Notes
- In `pieChartSource`, the title is placed unquoted after `title`. It is still passed through `safeLabel`.
- The `plotted` function carries an ESLint disable for `no-restricted-properties`. It formats machine data for chart source, not display text.
- `pieChartSource` indexes `values[index]` directly. If a label has no matching value, the comparison is `undefined > 0`, which is false, so the slice is skipped.
