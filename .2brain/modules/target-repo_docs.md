---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: docs/
files: 25
updated: 2026-12-19T12:36:47.328696+00:00
---

# docs/

## Purpose

`docs/` is the VitePress documentation site for the "Boilerplate Vue Frontend". It holds the Markdown content, split into operating guides and reference pages, and the VitePress setup that builds the site. That setup includes client-side Mermaid diagram rendering.

## Key parts

- **Site configuration** (`docs/.vitepress/config.mts`): sets site metadata and the top navigation. It also sets the Vite tweaks for bundling Mermaid and a custom Mermaid rendering hook. The sidebar for module pages is generated from the files in `docs/modules`. The other sidebars are hand-written.
- **Theme and Mermaid** (`docs/.vitepress/theme/`):
  - `index.ts` extends the default VitePress theme. It registers `MermaidDiagram` globally and adds a click-to-zoom overlay for rendered diagrams.
  - `MermaidDiagram.vue` takes diagram source as a prop and draws it as an SVG client-side. It redraws when the site switches between light and dark mode.
  - `mermaid-options.ts` holds the one shared Mermaid configuration, so every diagram looks the same. `MermaidDiagram.vue` adds the theme name and security level on top of it.
- **Landing page** (`docs/index.md`): uses the `home` layout.
- **Operate guides** (`docs/operate/`): `start.md` is a concept page. The task pages cover `admin-dashboard.md`, `environment.md`, `observability.md` and `umami.md`.
- **Reference pages** (`docs/reference/`): `start.md` is a concept page. The other pages are typed `reference`:
  - Code areas: `src-app.md`, `src-infrastructure.md`, `src-modules.md`, `src-ui.md`.
  - Tests: `tests.md`, `tests-e2e.md`.
  - Scripts and packages: `scripts.md`, `package-scripts.md`, `package-dependencies.md`.
  - Other topics: `contracts.md`, `endpoints.md`, `ops.md`, `root.md`, `glossary.md`.

## How it connects

- **`docs/modules/`**: `config.mts` builds the module-pages sidebar from the files in this directory.
- **`docs/understand/`**: this is a sibling docs section linked in the dependency graph. The evidence doesn't say how it is wired into the navigation.
- **`src/infrastructure/` and `src/modules/stats/`**: these appear as graph dependencies. The reference pages `src-infrastructure.md` and `src-modules.md` document the source tree. The operate guides `observability.md`, `umami.md` and `admin-dashboard.md` are likely related to the stats module. The evidence doesn't confirm this.
- **Repository root (`/`)**: `reference/root.md` documents it. `package-scripts.md` and `package-dependencies.md` cover the packaging files.

## Where to start

- `docs/.vitepress/config.mts`: shows how the site is organized, including the nav, the sidebars and the Mermaid setup.
- `docs/operate/start.md` or `docs/reference/start.md`: the concept-level entry points for the operating guides and the reference pages.

## Connected modules
```mermaid
flowchart LR
    m_docs["docs/"]
    m_docs_modules["docs/modules/<br/>30 files"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_stats["src/modules/stats/<br/>37 files"]
    m_docs --- m_docs_modules
    m_docs --- m_docs_understand
    m_docs --- m_src_infrastructure
    m_docs --- m_src_modules_stats
    style m_docs stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs_modules|docs/modules/]] · [[target-repo_docs_understand|docs/understand/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_stats|src/modules/stats/]]

## Files
- `docs/.vitepress/config.mts` — VitePress configuration for the "Boilerplate Vue Frontend" documentation site. It sets site metadata, a custom Mermaid rendering hook, Vite tweaks for bundling Mermaid, the top navigation, and sidebars. The sidebar for module pages is generated from the files in `docs/modules`, and the other sections are hand-written.
- `docs/.vitepress/theme/MermaidDiagram.vue` — A Vue single-file component that renders one Mermaid diagram on a VitePress docs page. It takes the diagram source as a prop, draws it as an SVG client-side, and redraws when the site switches between light and dark mode.
- `docs/.vitepress/theme/index.ts` — VitePress theme entry point. It extends the default VitePress theme, registers the `MermaidDiagram` Vue component globally, and adds a click-to-zoom overlay for rendered Mermaid diagrams in the docs.
- `docs/.vitepress/theme/mermaid-options.ts` — Exports a single shared Mermaid configuration object used for every diagram on the documentation site. It centralizes layout and color settings so all diagrams look consistent. Per its doc comment, `MermaidDiagram.vue` layers the theme name (light or dark) and the security level on top of these options.
- `docs/index.md` — layout: home
- `docs/operate/admin-dashboard.md` — type: task
- `docs/operate/environment.md` — type: task
- `docs/operate/observability.md` — type: task
- `docs/operate/start.md` — type: concept
- `docs/operate/umami.md` — type: task
- `docs/reference/contracts.md` — type: reference
- `docs/reference/endpoints.md` — type: reference
- `docs/reference/glossary.md` — type: reference
- `docs/reference/ops.md` — type: reference
- `docs/reference/package-dependencies.md` — type: reference
- `docs/reference/package-scripts.md` — type: reference
- `docs/reference/root.md` — type: reference
- `docs/reference/scripts.md` — type: reference
- `docs/reference/src-app.md` — type: reference
- `docs/reference/src-infrastructure.md` — type: reference
- `docs/reference/src-modules.md` — type: reference
- `docs/reference/src-ui.md` — type: reference
- `docs/reference/start.md` — type: concept
- `docs/reference/tests-e2e.md` — type: reference
- `docs/reference/tests.md` — type: reference

---
[[target-repo_INDEX|← target-repo index]]
