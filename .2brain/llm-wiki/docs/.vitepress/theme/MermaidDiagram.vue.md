---
source: docs/.vitepress/theme/MermaidDiagram.vue
source_sha256: c3c93eee79f42c55a081a974161dd48dcdba1f66f360e90e47f1c56ee6947d57
context_sha256: 5ea0d262cb54264f1b84126b40ac92e3713406e2f8687ff8e67eb8e87112bd11
generated_at: 2026-12-14T09:23:44.555187+00:00
model: claude-code:claude-sonnet-5-5
---

# docs/.vitepress/theme/MermaidDiagram.vue

## Purpose
A Vue single-file component that renders one Mermaid diagram inside the VitePress docs site. It takes the diagram source as a prop, draws it client-side, and redraws it when the site's light/dark appearance changes.

## Key elements
- **`code` prop** (`string`): the fence source, URL-encoded by a markdown rule in `config.mts` so it can sit in an HTML attribute. It is decoded with `decodeURIComponent` before rendering.
- **`isDark`** (from VitePress `useData()`): drives the Mermaid theme, `'dark'` or `'neutral'`.
- **`host` ref**: the `<div class="mermaid">` the SVG is placed into. The `mermaid` class is what the zoom overlay and `custom.css` select.
- **`render()`**: the core function.
  - Dynamically imports `mermaid`, so the server-side build never loads it.
  - Calls `mermaid.initialize` with the spread `mermaidOptions` plus these overrides: `startOnLoad: false`, `suppressErrorRendering: true`, `securityLevel: 'strict'`, `layout: 'dagre'`, `look: 'classic'` and the theme.
  - Calls `mermaid.render` and parses the returned SVG string with `DOMParser` as `text/html`.
  - Swaps the first element of the parsed body into the host with `replaceChildren`.
  - Never rejects. Errors go to `console.error` and are also written as text into the host.
- **`renderCounter`**: increments per render. A render that is no longer the latest does not touch the DOM. It also gives each render a unique id.
- **`idPrefix`**: a random per-component prefix, so ids from different diagrams don't collide.
- **`unmounted` flag**: set in `onBeforeUnmount`, so a late render does nothing.
- **Lifecycle**: `onMounted` and a `watch` on `isDark` both call `render()`.

## Relationships
- **`docs/.vitepress/theme/mermaid-options.ts`**: `mermaidOptions` is imported from it and spread into the options passed to Mermaid's initialisation. The component's own settings come after it, so they take precedence.
- **`docs/.vitepress/theme/index.ts`** (theme entry): this file does not reference it. It is presumably where the component is registered for use in markdown, but that is not visible here.

## Notes
- The SVG is parsed as HTML rather than XML, because Mermaid's HTML labels (`<br>`, `<i>`) are not well-formed XML. The string has already been sanitised by Mermaid under `securityLevel: 'strict'`, which also disables `click` callbacks.
- `suppressErrorRendering: true` stops Mermaid 12 from leaving an error node on `document.body`. The error is shown inside the host instead.
- `layout: 'dagre'` and `look: 'classic'` pin the look from Mermaid 11. Mermaid 12 defaults to the ELK layout and the `neo` look.
- Mermaid is initialised on every render, so each render picks up the current theme.
