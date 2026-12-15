---
source: tests/support/unit/fixtures-tasks.ts
source_sha256: c73e05afe253a2013cc9f3e58cd77f9777146d25a73e660d92b769235107877d
context_sha256: 27eb647f9d1b681cb8dc8963d2babc7a8d9e0b21668d6c9a6c2a5e6ea0c60b2f
generated_at: 2026-12-14T14:33:04.343954+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/fixtures-tasks.ts

## Purpose
Typed test-data factories for the `tasks` module's contract entities. Specs call them to get a valid `Task` or `TaskListItem` and override only the fields a case cares about. The file is tagged `// requires-module: tasks` and is deleted together with the module.

## Key elements
- `aTask(overrides?)` returns a `Task` shaped like an API answer for a new, unassigned visitor task. Defaults include id `t1`, `source: 'visitor'`, `kind: 'contact'`, `routeSet: 'TaskDisplay'`, empty `notes`, `overdue: false`, status `new` and a fixed `createdAt`. The `actions` flags default to resolve, markSpam, assign, note and delete allowed, and reopen and unassign not allowed. The result is validated against the `GetTaskResponse` schema.
- `aTaskListItem(overrides?)` returns a `TaskListItem`, a staff inbox row as `POST /tasks/search` answers it. It has a `messagePreview` instead of `message`/`notes`/`routeSet`, and the same default actions, email, subject, status and `createdAt` as `aTask`. It is a plain object literal and is not schema-validated.

## Relationships
- Imports `contractBody` from `tests/support/unit/orval-fixture-schema.ts` and uses it to validate `aTask` against `GetTaskResponse` from `@api/schemas`. Types `Task` and `TaskListItem` come from `@types`.
- The tasks specs `detail-view.spec.ts`, `inbox-view.spec.ts` and `store.spec.ts` (in `src/modules/tasks/tests/`) use these factories to build their fixtures.
- `tests/unit/support/fixtures.spec.ts` exercises the fixtures. This page does not say what it checks.

## Notes
- `contractBody` validates the value but returns the original object, never the parsed copy. An override the contract rejects therefore fails at the factory call, and the data a spec receives is exactly what it passed in.
- Only `aTask` is checked against the contract. `aTaskListItem` has no runtime validation, so it is only type-checked.
- Both factories use the same default id (`t1`), so specs that need several distinct items must override `id`.
