---
source: src/modules/stats/domain/mermaid.ts
source_sha256: 150512d74e12d319ba91300ae424a0d000ce2dc4a563914c663d809747e387f5
context_sha256: e95ea30884260fb8cb80c9ecbe6f3e5b678d28fc42cdb300123a06afc4b54c17
generated_at: 2026-12-14T12:51:29.533758+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/mermaid.ts

## Purpose
Converts a `ChartModel` into Mermaid diagram source text (`xychart-beta` and `pie`). Labels can originate from shop-owner-typed product or category titles, so every label is sanitised before it is placed in quotes. This keeps it from closing the quote, opening a directive or injecting markup. Mermaid itself is expected to run at `securityLevel: 'strict'` as a second line of defence.

## Key elements
- `safeLabel(text)` — replaces every character outside an allow-list (`\p{L}`, `\p{N}`, space and `. , : / & + ( ) ' · -`) with a space. It then collapses whitespace runs, trims, and truncates to 32 characters, ending in `…` when cut. The result never contains a quote or a line break.
- `xyChartSource(chart)` — builds `xychart-beta` source. It emits the title, an x-axis from `chart.labels`, a y-axis from `chart.yTitle` (empty string if absent), and one line per series (`kind [values…]`). Bars and lines are drawn in declared order.
- `pieChartSource(chart)` — builds `pie showData title …` from the first series only. Slices whose value is not greater than 0 are dropped because Mermaid refuses them.
- `plotted` (private) — rounds a value to at most two decimals and maps non-finite values to `0`.
- `MAX_LABEL_LENGTH` (private) — 32.

## Relationships
- Imports the `ChartModel` type from `src/modules/stats/domain/chart.ts`.
- Re-exported through the `src/modules/stats/domain/index.ts` barrel.
- Consumed by the UI layer, which feeds the generated source to Mermaid: `src/modules/stats/components/MermaidChart.vue` and `src/modules/stats/components/ChartWithTable.vue` in the stats module, and the VitePress `docs/.vitepress/theme/MermaidDiagram.vue`.
- Covered by `src/modules/stats/tests/domain.spec.ts`.
- `scripts/lighthouse/evaluate.ts` is also linked in the dependency graph. Nothing in this file shows how.

## Notes
- Sanitisation happens at source generation, not at render time, so any new Mermaid output added here must route every user-derived string through `safeLabel`.
- The pie title is not quoted, but it still goes through `safeLabel`.
- `plotted` carries an ESLint disable for `no-restricted-properties`, since its rounding feeds a machine format rather than display text.
- In `pieChartSource`, labels beyond the first series' length are skipped. `values[index] > 0` is false for a missing value.
