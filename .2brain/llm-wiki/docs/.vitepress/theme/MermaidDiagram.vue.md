---
source: docs/.vitepress/theme/MermaidDiagram.vue
source_sha256: c3c93eee79f42c55a081a974161dd48dcdba1f66f360e90e47f1c56ee6947d57
context_sha256: bcebec6020c92adc7c86cf78696e51f9d404cdd4757bea0ff30caa270f802576
generated_at: 2026-12-19T10:43:53.177953+00:00
model: claude-code:claude-sonnet-5-5
---

# docs/.vitepress/theme/MermaidDiagram.vue

## Purpose
A Vue single-file component that renders one Mermaid diagram on a VitePress docs page. It takes the diagram source as a prop, draws it as an SVG client-side, and redraws when the site switches between light and dark mode.

## Key elements
- **`code` prop** (`string`): the Mermaid fence source, URL-encoded by a markdown rule elsewhere in the docs config so it can sit in an HTML attribute. The component decodes it with `decodeURIComponent` before rendering.
- **`isDark`** (from VitePress `useData()`): chooses Mermaid's `dark` or `neutral` theme. A `watch` on it triggers a re-render.
- **`host` ref**: the `<div class="mermaid">` that receives the SVG. The `mermaid` class is what the zoom overlay and `custom.css` select.
- **`render()`**: dynamically imports `mermaid`, initializes it, then renders the diagram. It parses the returned SVG string with `DOMParser` as `text/html` and swaps it into the host with `replaceChildren`. It returns a promise that never rejects.
- **`renderCounter` / `idPrefix`**: the counter drops results from superseded renders and gives each render a unique element id. The random per-component prefix keeps ids from colliding across diagrams.
- **`unmounted` flag**: set in `onBeforeUnmount` so a late render stops touching the DOM.
- **Lifecycle**: `onMounted` runs the first render.

## Relationships
- **`docs/.vitepress/theme/mermaid-options.ts`**: `mermaidOptions` is imported and spread first into the Mermaid initialization options. The component then overrides or adds `startOnLoad: false`, `suppressErrorRendering: true`, `securityLevel: 'strict'`, `layout: 'dagre'`, `look: 'classic'` and `theme`.
- **`docs/.vitepress/theme/index.ts`**: the theme entry sits next to this component in the theme folder. Nothing in this file shows how it registers the component.
- **`docs/reference/package-dependencies.md`** and **`src/infrastructure/utils/logger.ts`**: this file doesn't import or reference either one. It reports errors with the browser console, not the project logger.

## Notes
- `mermaid` is imported dynamically inside `render()`, never at the top of the file, so the server-side build doesn't load it.
- `suppressErrorRendering: true` is set because Mermaid 12 otherwise leaves its error node on `document.body`. Failures are shown inside the host element as `Diagram not drawn: <message>` and also logged to the console.
- `layout: 'dagre'` and `look: 'classic'` pin the Mermaid 11 appearance. Mermaid 12 defaults to the ELK layout and the `neo` look.
- The SVG is parsed as HTML, not XML. Mermaid's HTML labels such as `<br>` and `<i>` aren't well-formed XML. The string is already sanitised by Mermaid under `securityLevel: 'strict'`.
- Initialization runs on every render, because the theme depends on the current `isDark` value.
