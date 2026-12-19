---
source: src/modules/stats/components/MermaidChart.vue
source_sha256: 7f968d5282e882714e01bdaeb3afdad4445568514e1becf953dd8e25ba39a3d7
context_sha256: a2b9ec119d6ec5011d417d529d2b637d116e3c285c5a8c36a4d6577bb1454286
generated_at: 2026-12-19T11:45:55.011026+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/components/MermaidChart.vue

## Purpose
A Vue component that renders Mermaid diagram source as an inline SVG for the stats module. Mermaid is loaded with a dynamic `import()` when a chart mounts. It therefore ships in the stats route's chunks and stays out of the entry bundle. The SVG is attached as a parsed DOM node, not through `innerHTML`, and Mermaid runs at `securityLevel: 'strict'`.

## Key elements
- **Props**
  - `definition`: Mermaid source. The comment says it comes from `src/modules/stats/domain/mermaid.ts`, never raw user text.
  - `label`: the chart's accessible name, used as the `aria-label`.
- **Named script block**: a plain `<script>` exporting `name: 'MermaidChart'`, which `<script setup>` can't declare itself.
- **`render()`**
  - Increments `renderCounter` and imports `mermaid` dynamically.
  - Calls `mermaid.initialize` with `startOnLoad: false`, `securityLevel: 'strict'`, `suppressErrorRendering: true`, and a theme of `dark` or `default` taken from Vuetify.
  - Calls `mermaid.render` with the id `${idPrefix}-${counter}`.
  - Parses the returned SVG with `DOMParser` as `text/html`, because Mermaid's HTML labels aren't well-formed XML.
  - Swaps the first body child into the host with `replaceChildren`.
  - On error, sets `failed = true`.
- **`host`**: ref to the element that holds the SVG.
- **`failed`**: ref that shows a `stats-page.chart-failed` status line, translated with `useI18n`.
- **`idPrefix`**: a random per-chart prefix so ids don't collide when several charts share a page.
- **Lifecycle**
  - `watch` on `[definition, theme.current.value.dark]` re-renders when either changes.
  - `onMounted` does the first render.
  - `onBeforeUnmount` sets `unmounted = true`.
- **Template**: a `div[data-test="stats-chart"]` wrapper with horizontal scroll. Inside it, `div[role="img"]` with `aria-label` is the host, followed by a `<p role="status" data-test="stats-chart-failed">` shown on failure.

## Relationships
- `ChartWithTable.vue` is a neighbor. The `label` prop's comment says the chart's data is in the "show as table" view, and the failure state relies on that view for the numbers.
- `index.ts` in the stats module is a neighbor of this file.
- `mermaid-chart.spec.ts` and `mermaid-chart-import-fails.spec.ts` are the tests for it. The second one matches the dynamic-import failure path, which ends up in the `failed` state.
- `docs/reference/package-dependencies.md` is a neighbor, presumably documenting the Mermaid dependency.

## Notes
- Stale renders are dropped. After the async steps, a result is ignored if the component has unmounted or a newer render has started (`current !== renderCounter`). Failures follow the same rule.
- `render()` records errors in `failed` and never rejects. For that reason the callers use `void render()` with ESLint floating-promise suppressions.
- `mermaid.initialize` runs on every render, so a theme change takes effect on the next render.
- If the parsed SVG has no first element, the host keeps its previous content. `failed` is still reset to `false`.
- The host has `min-h-32`.
