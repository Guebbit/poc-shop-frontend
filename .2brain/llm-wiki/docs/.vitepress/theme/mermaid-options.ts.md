---
source: docs/.vitepress/theme/mermaid-options.ts
source_sha256: 6ea78438eecc9eda8516f8c574e08f3b9ec73e25a1f6ae31242425a5bb37f316
context_sha256: c092dd6e012d83ebd48033cd538a11d27eb45fbe9fa8f8d9d4fa614dabee53a1
generated_at: 2026-12-14T09:23:56.532169+00:00
model: claude-code:claude-sonnet-5-5
---

# docs/.vitepress/theme/mermaid-options.ts

## Purpose
Exports a single shared Mermaid configuration object used for every diagram on the documentation site. It centralizes layout and color settings so all diagrams look consistent. Per its doc comment, `MermaidDiagram.vue` layers the theme name (light or dark) and the security level on top of these options.

## Key elements
- `mermaidOptions` (named export): a plain config object with:
  - `useMaxWidth: true` and `htmlLabels: true` as global settings.
  - `flowchart`: `nodeSpacing: 45`, `rankSpacing: 70`, `padding: 15`.
  - `themeVariables`: a color palette.
    - Primary: violet (`#f5f3ff` fill, `#7c3aed` border, `#111827` text).
    - Secondary: blue (`#eff6ff` fill, `#2563eb` border).
    - Tertiary: cyan (`#ecfeff` fill, `#0891b2` border).
    - Clusters: `clusterBkg` `#f8fafc`, `clusterBorder` `#cbd5e1`.
    - Lines: `lineColor` `#64748b`.

## Relationships
- `docs/.vitepress/theme/MermaidDiagram.vue` consumes `mermaidOptions` and adds the theme name and security level. Those two settings are intentionally not defined in this file.

## Notes
- The colors are fixed hex values. The file does not vary them by light or dark mode, so any dark-mode handling comes from the theme name that `MermaidDiagram.vue` supplies.
- The doc comment links to the Mermaid config schema (https://mermaid.js.org/config/schema-docs/config.html) as the reference for valid keys.
