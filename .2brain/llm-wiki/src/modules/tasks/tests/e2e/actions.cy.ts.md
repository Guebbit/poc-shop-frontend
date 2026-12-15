---
source: src/modules/tasks/tests/e2e/actions.cy.ts
source_sha256: 2977a870d0c1cc37838b2b429874450114a08e306524ab55a298f63575570b9d
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T13:01:14.122026+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/e2e/actions.cy.ts

## Purpose
Cypress end-to-end spec for the tasks page (the admin inbox of messages). It declares scenarios for the shared `actionTable` runner. They cover a failed row delete, which should keep the row listed and show an error alert, and the empty-inbox state.

## Key elements
- `actionTable('tasks', [...])` runs the two scenario definitions below under the `tasks` name.
- **Failed delete scenario**
  - Runs as persona `admin`.
  - `route` is a function. It first POSTs to `${apiUrl}/tasks` (apiUrl comes from `cy.env`) with an `Idempotency-Key` of `actions-<timestamp>` and a sample visitor message, because the seeded inbox is empty. It then returns `/en/tasks`.
  - `trigger` clicks the first `[data-test=task-delete]` and confirms with `[data-test=app-dialog-confirm]`.
  - `intercept` targets `DELETE **/tasks/*` (operation `/tasks/{id}`).
  - `kind: 'row'` with alert `task-row-action-error` and message "The delete failed". `listed: '[data-test=task-item]'` is the row selector that should remain listed.
  - The scenario name also says a retry succeeds.
- **Empty state scenario**
  - Runs as `admin` on the route `/en/tasks`.
  - `intercept` targets `POST **/tasks/search` (operation `/tasks/search`).
  - `kind: 'empty'`. `emptyBody` is a zero-item response with page 1, pageSize 10, totalItems 0 and totalPages 0.
  - `emptySchema` is `SearchTasksResponse`, a Zod schema imported from the generated REST contracts.
  - `empty` gives the empty-state copy selector `.v-empty-state` and the rows selector `[data-test=task-item]`.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner executes the scenarios, and this file only supplies data and callbacks.

## Notes
- The failed-delete scenario seeds its own data through the public `POST /tasks` endpoint. The `Idempotency-Key` uses `Date.now()`, so each run sends a distinct key.
- Selectors use `data-test` attributes, except the empty-state copy, which uses the Vuetify `.v-empty-state` class.
