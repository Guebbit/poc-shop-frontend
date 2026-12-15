---
source: tests/unit/scripts/e2e/module-tasks.spec.ts
source_sha256: d58fe2990bd33f4acaefb31e7a517fa6949cb52b1699806974fe2f422e0d9e22
context_sha256: 7998f1336907ace96846c547f1938281dce086d9ed21479bc3ef6c9c740737c8
generated_at: 2026-12-14T15:00:20.677395+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/module-tasks.spec.ts

## Purpose
Unit tests for `withModuleTasks` in `scripts/e2e/module-tasks.ts`, which gathers the Cypress tasks each module declares in a `tasks.ts` file under its own `<module>/tests/e2e/` folder and merges them onto the shared task set. The path is relative to the modules root, and the tests build it from fixtures. The tests run in the Node Vitest environment against a temporary directory tree.

## Key elements
- `writeTasks(module, source)`: helper that creates `<root>/<module>/tests/e2e/tasks.ts` with the given source and returns its path.
- `beforeEach` / `afterEach`: create a fresh temp directory (`mkdtempSync` under the OS temp dir) as `root` and remove it after each test.
- `withModuleTasks` test cases:
  - Merges a module's `e2eTasks` onto the shared tasks, with the shared task function kept by identity.
  - Returns the shared set unchanged when a module folder has no tasks file.
  - Rejects when two modules declare the same task name. The error is `Cypress task "<name>" is declared twice: <file1>, <file2>`.
  - Rejects when a module redeclares a shared task name. The error is `Cypress task "<name>" is declared twice: the shared tasks, <file>`.
  - Rejects when a tasks file lacks an `e2eTasks` export. The error is `<file> must export e2eTasks, an object of task functions`.

## Relationships
- Imports `withModuleTasks` from `scripts/e2e/module-tasks.ts` and calls it as `withModuleTasks(shared, root)`. The second argument is the modules root directory, and the function returns a promise of the merged tasks.
- Each test builds its own fixture modules under the temp root, so nothing depends on the real module folders.

## Notes
- Each test returns its promise (`.then` or `expect(...).rejects`) rather than using `async`/`await`.
- The duplicate-name error lists the conflicting files in the order the two modules are encountered. The test expects `alpha` before `beta`.
