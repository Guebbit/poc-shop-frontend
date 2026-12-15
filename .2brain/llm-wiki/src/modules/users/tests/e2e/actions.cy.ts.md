---
source: src/modules/users/tests/e2e/actions.cy.ts
source_sha256: 48a5ea493ede9c66d3fd01d7527e32a1dbb0a989db59302552c922a1eea08310
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T13:07:16.626514+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec for the users module's failure paths. It feeds a table of cases to the shared `actionTable` runner. Each case answers a request with a server fault, then checks that the UI shows the alert, keeps what the user typed, and works again once the stub is removed.

## Key elements
- `unique()`: a local helper that returns a run-unique string (timestamp plus a random number). It keeps usernames and emails from colliding when several specs share one backend.
- `actionTable('users', [...])`: registers four cases, listed below.
  - **Failed create** (`kind: 'form'`)
    - Route: `/en/users/create`, as `admin`.
    - `prepare` types an email and username.
    - `trigger` submits the form.
    - Stubbed request: `POST **/users`, operation `/users`.
    - Expected alert: `user-create-submit-error`, message "The create failed".
  - **Failed edit** (`kind: 'form'`)
    - `route` is a function. It creates a user through `cy.apiAs('admin', 'POST', '/users', ...)` and resolves to `/en/users/<id>/edit`.
    - `prepare` checks that the username field is not empty, then appends `-edited`.
    - Stubbed request: `PATCH **/users/*`, operation `/users/{id}`.
    - Expected alert: `user-edit-submit-error`, message "The save failed".
  - **Failed delete** (`kind: 'row'`)
    - Route: `/en/users`.
    - `trigger` clicks the first `row-delete`, then clicks `app-dialog-confirm`.
    - Stubbed request: `DELETE **/users/*`, operation `/users/{id}`.
    - Expected alert: `users-list-row-action-error`, message "The delete failed".
    - `listed: '[data-test=list-row]'` is the selector for the rows that must stay listed.
  - **Slow record read** (`kind: 'slow'`)
    - `route` resolves via `cy.accountInRole('user')` to `/en/users/<id>/edit`.
    - Stubbed request: `GET **/users/*`, operation `/users/{id}`.
    - `field: 'user-edit-username'`, `typed: 'typed-before-the-switch'`.
    - The form stays closed until the read lands. After a refetch, the typed value must still be there.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner holds the actual test logic: applying the intercept, asserting the alert, retrying. This file only supplies module-specific data: routes, selectors, intercept matchers, alert ids and messages.

## Notes
- All cases run as the `admin` persona and use `/en/` locale routes.
- `route` can be a static string or a function that returns a path or a Cypress chain. The edit and slow cases use this to set up data first.
- The `intercept.operation` values are OpenAPI-style path templates, such as `/users/{id}`, next to the glob `url` matchers.
- Selectors use `data-test` attributes.
- The edit and delete cases act on existing data. The edit case creates its own user, so it does not depend on seeded records. The delete case clicks the first row in the list.
