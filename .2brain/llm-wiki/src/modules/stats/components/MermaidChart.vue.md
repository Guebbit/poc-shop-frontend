---
source: src/modules/stats/components/MermaidChart.vue
source_sha256: 7f968d5282e882714e01bdaeb3afdad4445568514e1becf953dd8e25ba39a3d7
context_sha256: 3c5347782bf8d807ba89db8023db6f5687b2e1779512fe1c86e3823938f6cdd3
generated_at: 2026-12-14T12:49:31.364502+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/components/MermaidChart.vue

## Purpose
A Vue component that renders Mermaid diagram source as an inline SVG. Mermaid is loaded lazily with a dynamic `import()` when a chart mounts, so it stays out of the entry bundle. Rendering is locked down: the SVG is attached as a parsed DOM node rather than via `innerHTML`, and Mermaid runs at `securityLevel: 'strict'`.

## Key elements
- **Named script block**: a plain `<script>` exporting `{ name: 'MermaidChart' }`, which gives the SFC a stable name for devtools and `<KeepAlive>`. `<script setup>` can't declare one itself.
- **Props**:
  - `definition`: the Mermaid source string, expected to come from `src/modules/stats/domain/mermaid.ts` and never from raw user text.
  - `label`: the chart's accessible name.
- **`render()`**:
  - Increments `renderCounter`.
  - Imports `mermaid`.
  - Calls `mermaid.initialize` with `startOnLoad: false`, `securityLevel: 'strict'` and `suppressErrorRendering: true`. The theme is `'dark'` or `'default'`, taken from Vuetify's current theme.
  - Calls `mermaid.render` with the id `${idPrefix}-${counter}`.
  - Parses the resulting SVG with `DOMParser` as `text/html` and swaps its first body element into `host` with `replaceChildren`.
  - Sets `failed` to `true` on any error.
- **`idPrefix`**: a random per-chart prefix, so ids of charts on the same page don't collide.
- **`failed`**: a ref that shows a `role="status"` line with the i18n key `stats-page.chart-failed` (`data-test="stats-chart-failed"`).
- **`watch`**: re-renders when `definition` or the Vuetify dark flag changes.
- **`onMounted` / `onBeforeUnmount`**: the first render runs on mount. Unmount sets the `unmounted` flag.
- **Template**: a `data-test="stats-chart"` wrapper with horizontal overflow. Inside it, the host `div` has `role="img"`, `:aria-label="label"` and `min-h-32`.

## Relationships
- `src/modules/stats/domain/mermaid.ts` is the source of the `definition` strings, per the prop doc comment. This file doesn't import it.
- `ChartWithTable.vue`: the `label` prop doc says the chart's data is in the "show as table" view. That view and the table are not part of this file.
- `index.ts`, `mermaid-chart.spec.ts` and `mermaid-chart-import-fails.spec.ts` are neighbors in the graph. The file itself shows no code that touches them. The import-failure spec fits the `.catch` path that sets `failed`.

## Notes
- **Stale renders**: `renderCounter` is checked after each async step. If the component has unmounted, or a newer render has started, the older result is discarded and never touches the DOM.
- **Parsing as HTML**: the SVG is parsed as `text/html`, not `image/svg+xml`. Mermaid's HTML labels (`<br>`, `<i>`) aren't well-formed XML and would produce a parse error.
- **Failure handling**: `render()` doesn't reject. It records failure in `failed`, which is why the floating-promise lint rules are disabled at the call sites.
- **Failure and the previous drawing**: on failure the earlier SVG, if any, isn't cleared. Only the status line is shown.
- **Re-initialising**: `mermaid.initialize` runs on every render so the theme is applied each time.
