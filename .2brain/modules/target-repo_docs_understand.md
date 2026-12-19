---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: docs/understand/
files: 31
<<<<<<< HEAD
updated: 2026-12-14T15:16:05.576857+00:00
=======
updated: 2026-12-19T06:51:17.815159+00:00
>>>>>>> core
---

# docs/understand/

## Purpose

<<<<<<< HEAD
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
=======
`docs/understand/` is the "theory" section of the docs. It explains how the frontend boilerplate is structured and why: the architecture, the layer and module rules, the design system, the request flow, security and the tooling choices. It covers patterns and structure rather than product details or step-by-step how-tos. Most pages are `concept` pages. There is one `reference` page (`extension-points.md`) and one `task` page (`modules-adding-and-deleting.md`).

## Key parts

- **Orientation:** `start.md` (the section's entry page), `reading-path.md` (the nine files to read in the first hour, in order), `tours.md` (the in-app guided tours built on driver.js) and `roadmap.md` (planned work that isn't built yet).
- **Architecture and structure:** `architecture.md` (the big blocks and their boundaries), `layers.md` and `layers-decisions.md` (the folder map and the reasoning behind it), and `modules.md` (what a module may know and what it costs to add or delete one). `modules-adding-and-deleting.md` is the task version, and `extension-points.md` lists where a module can plug into the kernel or shell.
- **Domain modelling:** `domain-layer.md`, `domain-layer-ddd.md` and `strategic-ddd.md`.
- **Data, state and runtime behaviour:** `request-flow.md` and `request-flow-strategies.md`, `state-and-routing.md`, `loading-state.md`, `realtime.md`, `browser-storage.md` and `i18n.md`.
- **Rules and routes:** `shared-rules.md` (data rules kept in YAML under `shared/rules/` and turned into generated TypeScript by `npm run regenerate`) and `sitemap.md` (the route table and access control, kept in sync by a test).
- **Design and content:** `design-system.md`, `design-system-touch-and-layout.md`, `design-judgement.md` and `content-style.md`.
- **Security:** `security.md` and `web-attack-defences.md`.
- **Tooling:** `tool-map.md`, `tools-explained.md` and `runtime.md` (why each dependency exists and where it fits).

## How it connects

- **`docs/modules/`:** Pages here link to it heavily, about 48 links. The `understand` pages give the general rules, and `docs/modules/` holds the per-module detail.
- **`docs/reference/`:** A handful of links point there for exact lookups.
- **Other sibling doc sections:** The most-linked sibling is `docs/build/`, with about 57 links. `docs/operate/` also gets some links. Neither is in the dependency list above.
- **Repository root:** These pages describe the code in `src/` (for example `src/kernel/registry.ts`) and the tests under `tests/`. They also mention the root-level `shared/rules/` and the `npm run regenerate` script. Some of those tests, such as the sitemap spec, check that the docs haven't drifted from the code.

## Where to start

- `start.md`: the section's entry page, with a one-screen overview of the theory.
- `reading-path.md`: names the few files that carry the shape of the whole codebase, in reading order, and says what to skip. Read `architecture.md` and `layers.md` after it.
>>>>>>> core

## Connected modules
```mermaid
flowchart LR
    m_docs_understand["docs/understand/"]
<<<<<<< HEAD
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
=======
    m_docs_modules["docs/modules/<br/>12 files"]
    m_docs_reference["docs/reference/<br/>15 files"]
    m_docs_understand --- m_docs_modules
    m_docs_understand --- m_docs_reference
    style m_docs_understand stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs_modules|docs/modules/]] · [[target-repo_docs_reference|docs/reference/]]
>>>>>>> core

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
