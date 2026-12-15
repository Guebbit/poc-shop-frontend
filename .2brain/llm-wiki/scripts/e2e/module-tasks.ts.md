---
source: scripts/e2e/module-tasks.ts
generated_at: 2026-12-14T09:36:57.746994+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/module-tasks.ts

## Purpose
Discovers and merges the Node-side Cypress tasks that individual modules contribute. A module that needs a task exports `e2eTasks` from `src/modules/<name>/tests/e2e/tasks.ts`. Deleting the module removes its tasks, and `cypress.config.ts` does not have to name any of them. The file does not depend on Cypress, so the unit suite can test it without a browser.

## Key elements
- **`E2eTasks`** (type): a record of task name to function. Each function receives the single argument passed to `cy.task`. It is declared with method-style bivariance so that tasks with typed parameters are assignable and Cypress' own `Task` type accepts the set.
- **`withModuleTasks(shared, modulesRoot = 'src/modules')`**: returns a promise of the `shared` tasks plus every module's tasks.
  - It lists the entries of `modulesRoot` and keeps those where `<modulesRoot>/<name>/tests/e2e/tasks.ts` exists.
  - It loads each file and merges the results.
  - It throws if a task name is declared twice, naming both owners (`the shared tasks` or a file path).
  - It throws if a tasks file lacks an `e2eTasks` object.
- **`loadTasks(file)`** (internal): dynamically imports a module's tasks file by absolute path and checks that `e2eTasks` is a non-null object.
- **`TASKS_FILE`** (internal): the constant `tests/e2e/tasks.ts`, the path of the tasks file relative to a module's folder.

## Relationships
- `cypress.config.ts`: the consumer. It calls `withModuleTasks` with its shared tasks, so modules register tasks without being named there.
- `tests/unit/scripts/e2e/module-tasks.spec.ts`: the unit test for this file.

## Notes
- Duplicate task names fail the run. Cypress itself only warns and lets the last registration win.
- The import path is computed, so no tsconfig follows it and the tasks file stays out of the unit-test project.
- The code that module tasks run belongs in the module's `tests/node/`, outside `e2e/`, so the unit suite can cover it.
- `modulesRoot` is resolved relative to the process working directory, and `readdirSync` will throw if the folder is missing.
- Only the existence of the tasks file is checked. Modules without one are skipped silently.
