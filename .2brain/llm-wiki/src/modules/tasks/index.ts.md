---
source: src/modules/tasks/index.ts
source_sha256: 4336e2ee73087d29f0572b3e4f7f7cdae9637fa3710714dbc90aaefa6909c7ac
context_sha256: 74f7e787e624a6702260c1a13eeb1dd4d8d693b95576d75e5c5fe4aa279a0bcb
generated_at: 2026-12-14T12:58:50.491747+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/index.ts

## Purpose
Public barrel for the `tasks` module. It re-exports everything the module offers to sibling modules, so siblings import from one entry point instead of reaching into internal files or copying logic.

## Key elements
- `export * from './enums'`: task enums.
- `export * from './record-routes'`: record route helpers.
- `export * from './store'`: the tasks store.
- `export * from './task-kind'`: task kind definitions.
- `export * from './task-ref'`: task reference definitions.
- `export * from './composables/use-task-badge'`: the `use-task-badge` composable.

The file has no logic of its own. It only re-exports.

## Relationships
It re-exports all six neighbors: `src/modules/tasks/enums.ts`, `src/modules/tasks/record-routes.ts`, `src/modules/tasks/store.ts`, `src/modules/tasks/task-kind.ts`, `src/modules/tasks/task-ref.ts` and `src/modules/tasks/composables/use-task-badge.ts`. Whatever those files export becomes part of the module's public surface. The sibling modules that import this barrel are not shown in the file.

## Notes
- Unused exports are allowed on purpose. An export nobody imports yet costs nothing, and a missing one makes the next author copy the logic.
- These are deliberately **not** published: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also not published unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The rule behind the barrel is in `docs/understand/strategic-ddd.md` §5.
