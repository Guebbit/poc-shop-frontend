---
source: src/modules/api-keys/tests/e2e/actions.cy.ts
source_sha256: 67b0f33e1f8d57a0744a456d9f130e94872c9f53fbe8a30bd204156b2dcda21e
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T10:45:18.248823+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec covering the api-keys module's server-fault paths. It feeds two failure scenarios (mint and revoke) into the shared `actionTable` runner. Each scenario has its request answered by a server fault. The UI must show the error alert, keep the user's state, and work again once the stub is removed.

## Key elements
- `weekAhead()`: returns a `datetime-local`-formatted value (ISO string sliced to 16 chars) set 7 days ahead. The mint form requires an expiry.
- `actionTable('api-keys', [...])`: registers two rows:
  - **Failed mint**
    - Persona `admin`, route `/en/api-keys/create`.
    - `prepare` fills the name, picks the `display:Locale` permission, and sets the expiry.
    - `trigger` submits the form.
    - Intercepts `POST **/api-keys` (operation `/api-keys`).
    - Kind `form`, expects alert `api-key-create-error` with message "The mint failed".
  - **Failed revoke**
    - Persona `admin`.
    - `route` is a function: it creates a key through `cy.apiAs('admin', 'POST', '/api-keys', …)` (named `fault-<timestamp>`, permission `display:Locale`, 7-day expiry), then resolves to `/en/api-keys`.
    - `trigger` clicks the first `row-revoke` button, then confirms in the dialog (`app-dialog-confirm`).
    - Intercepts `DELETE **/api-keys/*` (operation `/api-keys/{id}`).
    - Kind `row`, expects alert `api-keys-list-row-action-error` with message "The revoke failed", and `listed: '[data-test=list-row]'` to check the key stays listed.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner consumes the row definitions (`name`, `persona`, `route`, `prepare`, `trigger`, `intercept`, `kind`, `alert`, `message`, `listed`) and executes the fault/retry flow. This file defines only the data and steps.

## Notes
- `route` may be a string or a function returning a Cypress chain that resolves to a path. The revoke row uses this to seed its data.
- The 7-day expiry is computed inline in the revoke row's `expiresAt` rather than through `weekAhead()`, because the API takes a full ISO string.
- Selectors use `data-test` attributes.
