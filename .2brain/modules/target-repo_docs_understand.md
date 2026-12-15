---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: docs/understand/
files: 31
updated: 2026-12-14T15:16:05.576857+00:00
---

# docs/understand/

## Purpose

`docs/understand/` is the "how the boilerplate thinks" section of the docs. It holds concept pages about patterns, structure and the reasoning behind them, not product details. It is written for developers and architects, and it explains why the code is shaped the way it is.

## Key parts

- **Orientation**: `start.md` (section overview), `reading-path.md` (the first hour in the codebase, with the files to read in order), `tours.md` (the in-app guided tour built on driver.js), and `sitemap.md` (the locale-prefixed route table and access control).
- **Architecture and layering**: `architecture.md` (big blocks and their boundaries), `layers.md` and `layers-decisions.md` (folder order and the reasons for it), `modules.md` and `modules-adding-and-deleting.md` (feature modules, plus a task page for adding or removing one), and `extension-points.md` (reference).
- **Domain design**: `domain-layer.md`, `domain-layer-ddd.md` and `strategic-ddd.md`.
- **Runtime behaviour**: `runtime.md`, `request-flow.md` and `request-flow-strategies.md`, `state-and-routing.md`, `loading-state.md`, `realtime.md`, `browser-storage.md`, and `i18n.md`.
- **Security**: `security.md` and `web-attack-defences.md`.
- **UI and design**: `design-system.md`, `design-system-touch-and-layout.md`, `design-judgement.md` and `content-style.md`.
- **Tooling and rules**: `tool-map.md` and `tools-explained.md` (why each dependency is there), `shared-rules.md`, and `roadmap.md`.

## How it connects

- **`docs/`**: this is one section of the wider docs. Pages link out to sibling sections, such as the API contracts page under `build/` and the file glossary under `reference/`.
- **`src/` and `src/infrastructure/`**: these pages describe the application code. Several of them, such as `modules.md`, `request-flow.md`, `realtime.md`, `loading-state.md` and `browser-storage.md`, name concrete source paths, including `src/infrastructure`. The pages are descriptive; nothing in the source is generated from them.
- **`scripts/audit/`**: `design-system.md` points to the `css-invasive` audit skill at `scripts/audit/css-invasive/SKILL.md` as the way to check CSS for invasiveness.

## Where to start

- `start.md`: the section overview, with the core theory on one screen.
- `reading-path.md`: names the nine files that carry the shape of the codebase and says what to skip. Read it with the app running beside it.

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
