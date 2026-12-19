---
source: scripts/e2e/module-tasks.ts
generated_at: 2026-12-19T10:51:20.385470+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/module-tasks.ts

## Purpose
Discovers and merges the Node-side Cypress tasks that individual modules contribute. A module that needs a task adds `src/modules/<name>/tests/e2e/tasks.ts` exporting `e2eTasks`. Deleting the module removes its tasks, and `cypress.config.ts` never names them. The file doesn't import Cypress, so the unit suite can test it without a browser.

## Key elements
- **`E2eTasks`** (type): a record of task name to function. Each function takes the single argument passed to `cy.task`. It is declared with method-form bivariance so tasks with typed parameters fit `unknown` and Cypress' own `Task` type accepts the set.
- **`TASKS_FILE`** (private constant): the path of the tasks file inside a module, relative to the module's folder (`tests/e2e/tasks.ts`).
- **`loadTasks(file)`** (private): dynamically imports a tasks file by absolute path and returns its `e2eTasks`. It throws if `e2eTasks` is missing or isn't an object.
- **`withModuleTasks(shared, modulesRoot = 'src/modules')`** (exported): reads each folder under `modulesRoot` and keeps the ones that contain a tasks file. It loads those files and returns `shared` plus every module's tasks as one object. It throws if a task name is declared twice (the message names both owners) or if a tasks file lacks `e2eTasks`.

## Relationships
- `cypress.config.ts` is the consumer. It passes in the shared tasks and receives the merged set, so it doesn't list module tasks.
- `tests/unit/scripts/e2e/module-tasks.spec.ts` is the unit test for this file. It is pinned without Cypress because the file has no Cypress dependency.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is a related test in the dependency graph. The file content doesn't show how the two connect.

## Notes
- Cypress only warns about a duplicate task name and lets the last registration win. This file throws instead, so a duplicate stops the run.
- The import path is computed at run time, so no tsconfig follows it and the tasks files stay out of the unit project.
- The code the tasks run belongs in the module's `tests/node/`, outside `e2e/`, so the unit suite can pin it.
- Directory scanning uses synchronous `readdirSync`, which throws if `modulesRoot` doesn't exist.
- Further reference: `docs/reference/tests.md`.
