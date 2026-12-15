---
source: src/modules/tasks/enums.ts
source_sha256: fbb93bb83ccd005d031b500a180253381172d6f28645950be8189d3876ad5d15
context_sha256: f072c44ca514fc4aab2e350342b1c0d0b0ec8438cf4daa4a31e38f4df6a2077c
generated_at: 2026-12-14T12:58:30.909155+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/enums.ts

## Purpose
Re-exports the runtime enum constants from the generated API (`@api`) for the tasks module. Its module comment says a `.vue` file may not import `@api` directly, so templates that branch on these values get them through this file. The vocabulary covers the task inbox's status, category, kind and source filters.

## Key elements
- `TaskStatus`: re-exported from `@api`.
- `TaskCategory`: re-exported from `@api`.
- `TaskKind`: re-exported from `@api`.
- `TaskSource`: re-exported from `@api`.

The file defines no logic of its own. It only contains the single `export { ... } from '@api'` statement.

## Relationships
- `src/modules/tasks/index.ts`: the module's barrel. Per the module comment, it publishes these enums, so sibling modules read them from `@/modules/tasks`.
- `src/modules/tasks/views/Contact.vue` and `src/modules/tasks/views/TaskInbox.vue`: view components in the module. This file exists so `.vue` files can get the enums without importing `@api`.
- `src/modules/tasks/schemas.ts` and `src/modules/tasks/task-kind.ts`: both are linked to this file in the dependency graph. The file content doesn't show how they use it.
- `src/modules/tasks/tests/task-kind.spec.ts`: also linked in the graph, and it likely exercises `TaskKind` through `task-kind.ts`. The file content doesn't show this.

## Notes
- The enums are re-exported one at a time, as named exports, so each is an explicit entry point.
- To add another enum, extend the export list here. The module comment says the barrel publishes these enums, so you may also need to update `index.ts`.
