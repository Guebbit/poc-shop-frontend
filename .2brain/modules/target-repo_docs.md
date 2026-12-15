---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: docs/
files: 25
updated: 2026-12-14T15:15:45.853179+00:00
---

# docs/

## Purpose

`docs/` is the VitePress documentation site for the "Boilerplate Vue Frontend". It holds the Markdown content (a home page plus operating guides and reference pages) and the site tooling: configuration, a custom theme, and Mermaid diagram rendering.

## Key parts

- **Site configuration** (`docs/.vitepress/config.mts`): sets site metadata, the top navigation and sidebars, and a custom Mermaid rendering hook. It also has Vite tweaks for bundling Mermaid. The sidebar for module pages is generated from the files in `docs/modules`. The other sidebars are hand-written.
- **Theme and Mermaid support** (`docs/.vitepress/theme/`):
  - `index.ts` extends the default VitePress theme. It registers `MermaidDiagram` globally and adds a click-to-zoom overlay for rendered diagrams.
  - `MermaidDiagram.vue` renders one diagram client-side from a prop. It redraws when the light/dark appearance changes.
  - `mermaid-options.ts` holds the shared Mermaid layout and color settings. `MermaidDiagram.vue` adds the theme name and security level on top of them.
- **Home page** (`docs/index.md`): uses the `home` layout.
- **Operate guides** (`docs/operate/`): task-style pages for the admin dashboard, environment, observability and Umami. `start.md` is the concept page that introduces the section.
- **Reference pages** (`docs/reference/`): reference pages for contracts, endpoints, glossary, ops, package dependencies, package scripts, and the repo root. Further pages cover `scripts`, `src-app`, `src-infrastructure`, `src-modules`, `src-ui`, `tests` and `tests-e2e`. `start.md` is the concept entry page.

## How it connects

- **Sibling doc sections:** `docs/modules/` feeds the generated module sidebar in `config.mts`. `docs/understand/` is another documentation section linked from this module.
- **Code areas the reference pages are named after:** the root, `scripts/`, `scripts/e2e/`, `src/`, `src/app/`, `src/infrastructure/`, `src/modules/` and `src/ui/`, plus `tests` and `tests-e2e`. The `src/modules/` page covers the `notes` and `stats` modules. These are documentation targets, not imports. The files shown here don't indicate any runtime code dependency.

## Where to start

- `docs/.vitepress/config.mts`: shows how the site is assembled, including navigation, sidebars and Mermaid wiring.
- `docs/reference/start.md` (or `docs/operate/start.md`): the entry page for each content section.

## Connected modules
```mermaid
flowchart LR
    m_docs["docs/"]
    m_docs_modules["docs/modules/<br/>29 files"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts["scripts/<br/>71 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_src["src/<br/>22 files"]
    m_src_app["src/app/<br/>31 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_notes["src/modules/notes/<br/>40 files"]
    m_src_modules_stats["src/modules/stats/<br/>37 files"]
    m_src_ui["src/ui/<br/>58 files"]
    m_docs --- m_docs_modules
    m_docs --- m_docs_understand
    m_docs --- m_scripts
    m_docs --- m_scripts_e2e
    m_docs --- m_src
    m_docs --- m_src_app
    m_docs --- m_src_infrastructure
    m_docs --- m_src_modules_notes
    m_docs --- m_src_modules_stats
    m_docs --- m_src_ui
    style m_docs stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs_modules|docs/modules/]] · [[target-repo_docs_understand|docs/understand/]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src|src/]] · [[target-repo_src_app|src/app/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_notes|src/modules/notes/]] · [[target-repo_src_modules_stats|src/modules/stats/]] · [[target-repo_src_ui|src/ui/]]

## Files
- `docs/.vitepress/config.mts` — VitePress configuration for the "Boilerplate Vue Frontend" documentation site. It sets site metadata, a custom Mermaid rendering hook, Vite tweaks for bundling Mermaid, the top navigation, and sidebars. The sidebar for module pages is generated from the files in `docs/modules`, and the other sections are hand-written.
- `docs/.vitepress/theme/MermaidDiagram.vue` — A Vue single-file component that renders one Mermaid diagram inside the VitePress docs site. It takes the diagram source as a prop, draws it client-side, and redraws it when the site's light/dark appearance changes.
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
