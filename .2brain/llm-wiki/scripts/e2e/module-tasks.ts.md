---
source: scripts/e2e/module-tasks.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:36:57.746994+00:00
=======
generated_at: 2026-12-19T06:02:36.966642+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/module-tasks.ts

## Purpose
<<<<<<< HEAD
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
=======
Discovers and merges the Node-side Cypress tasks that individual modules contribute, so `cypress.config.ts` doesn't have to list them. A module that needs a task adds a tasks file under its own folder in `src/modules/<name>/` and exports `e2eTasks`. Removing the module removes its tasks. The file has no Cypress dependency, so unit tests can exercise it without a browser.

## Key elements
- `E2eTasks`: type for a set of tasks, `Record<string, (argument: unknown) => unknown>`. It is declared with method-form syntax so that tasks with typed parameters are assignable (bivariant parameter checking) and Cypress' own `Task` type accepts the set.
- `withModuleTasks(shared, modulesRoot = 'src/modules')`: the main export. It scans each folder under `modulesRoot` for the module's tasks file, loads every file found, and returns a promise of `shared` plus all module tasks merged into one object.
- `loadTasks(file)` (internal): dynamically imports one tasks file by absolute path and returns its `e2eTasks` export. It throws if that export is missing or isn't an object.
- `TASKS_FILE` (internal): the relative location of the tasks file inside a module (`tests/e2e/tasks.ts`).

## Relationships
- `cypress.config.ts`: the consumer. The header says the config names no module tasks, so it passes only its shared tasks through `withModuleTasks`.
- `tests/unit/scripts/e2e/module-tasks.spec.ts`: the unit spec that exercises this file. The file's purity from Cypress exists to make that possible.
- `tests/unit/scripts/mutation/ci/waves.spec.ts`: listed as a graph neighbor. Nothing in this file shows how the two interact.

## Notes
- Duplicate task names throw an error naming both sources, with shared tasks reported as "the shared tasks". Cypress itself only warns and lets the last registration win.
- The import path is computed, so no tsconfig follows it and the tasks file stays out of the unit-test project. The code those tasks run belongs in the module's `tests/node/`, outside `e2e/`, so unit tests can cover it.
- Module folders without a tasks file are skipped silently. `readdirSync(modulesRoot)` is not guarded, so a missing `modulesRoot` throws.
- Further documentation is referenced at `docs/reference/tests.md`.
>>>>>>> core
