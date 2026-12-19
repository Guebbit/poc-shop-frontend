---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: docs/understand/
files: 31
updated: 2026-12-19T08:46:04.016489+00:00
---

# docs/understand/

## Purpose

`docs/understand/` holds the explanatory documentation for the codebase. Almost every page is a concept page, meaning it explains why and how the system is shaped rather than how to do a particular task. It covers architecture, layering, the domain model, request handling, runtime behavior, security, the design system, and content and i18n conventions. It also has a small reference page (`extension-points.md`) and a task page (`modules-adding-and-deleting.md`).

This page is based on the file names and their declared types. I couldn't read the files themselves.

## Key parts

- **Orientation and navigation**: `start.md`, `reading-path.md`, `tours.md`, `sitemap.md`, `tool-map.md`, `tools-explained.md` and `roadmap.md`. These appear to be entry points and guides for finding your way around.
- **Architecture and layering**: `architecture.md`, `layers.md`, `layers-decisions.md`, `modules.md`, `shared-rules.md` and `runtime.md`. They describe the overall structure, how it is divided into layers and modules, the decisions behind that, and the rules shared across it.
- **Domain modelling**: `domain-layer.md`, `domain-layer-ddd.md` and `strategic-ddd.md`. These cover the domain layer and the domain-driven design approach.
- **Request and data flow**: `request-flow.md`, `request-flow-strategies.md`, `state-and-routing.md`, `loading-state.md`, `realtime.md` and `browser-storage.md`. They cover how requests, state, routing, loading, realtime updates and browser-side storage work.
- **Security**: `security.md` and `web-attack-defences.md`.
- **UI and content**: `design-system.md`, `design-system-touch-and-layout.md`, `design-judgement.md`, `content-style.md` and `i18n.md`. They cover the design system, touch and layout concerns, design judgement, content style and internationalization.
- **Extending the system**: `extension-points.md` is the reference page. `modules-adding-and-deleting.md` is the task-oriented page on adding and removing modules.

## How it connects

- **`docs/`**: This is a subsection of the wider documentation tree. The pages here are the "understand" (concept) material in it.
- **`docs/modules/`**: `modules.md` and `modules-adding-and-deleting.md` discuss modules as a concept and as a task. `docs/modules/` is the linked module in the dependency graph.
- **Repository root (`/`)**: The dependency graph links this module to the root. I can't tell from the evidence what the link is. It is probably the repository-level docs or entry points, which would tie in with the overview pages here.

## Where to start

- `start.md`: it is the likely entry point to this section.
- `reading-path.md`: it suggests an order for reading the rest.
- `architecture.md`: read it next for the big picture before the layer, domain and flow pages.

## Connected modules
```mermaid
flowchart LR
    m_docs_understand["docs/understand/"]
    m_docs["docs/<br/>25 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src["src/<br/>22 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_docs_understand --- m_docs
    m_docs_understand --- m_scripts_audit
    m_docs_understand --- m_src
    m_docs_understand --- m_src_infrastructure
    style m_docs_understand stroke-width:3px
```

[[target-repo_docs|docs/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src|src/]] · [[target-repo_src_infrastructure|src/infrastructure/]]

## Files
- `docs/understand/architecture.md` — type: concept
- `docs/understand/browser-storage.md` — type: concept
- `docs/understand/content-style.md` — type: concept
- `docs/understand/design-judgement.md` — type: concept
- `docs/understand/design-system-touch-and-layout.md` — type: concept
- `docs/understand/design-system.md` — type: concept
- `docs/understand/domain-layer-ddd.md` — type: concept
- `docs/understand/domain-layer.md` — type: concept
- `docs/understand/extension-points.md` — type: reference
- `docs/understand/i18n.md` — type: concept
- `docs/understand/layers-decisions.md` — type: concept
- `docs/understand/layers.md` — type: concept
- `docs/understand/loading-state.md` — type: concept
- `docs/understand/modules-adding-and-deleting.md` — type: task
- `docs/understand/modules.md` — type: concept
- `docs/understand/reading-path.md` — type: concept
- `docs/understand/realtime.md` — type: concept
- `docs/understand/request-flow-strategies.md` — type: concept
- `docs/understand/request-flow.md` — type: concept
- `docs/understand/roadmap.md` — type: concept
- `docs/understand/runtime.md` — type: concept
- `docs/understand/security.md` — type: concept
- `docs/understand/shared-rules.md` — type: concept
- `docs/understand/sitemap.md` — type: concept
- `docs/understand/start.md` — type: concept
- `docs/understand/state-and-routing.md` — type: concept
- `docs/understand/strategic-ddd.md` — type: concept
- `docs/understand/tool-map.md` — type: concept
- `docs/understand/tools-explained.md` — type: concept
- `docs/understand/tours.md` — type: concept
- `docs/understand/web-attack-defences.md` — type: concept

---
[[target-repo_INDEX|← target-repo index]]
