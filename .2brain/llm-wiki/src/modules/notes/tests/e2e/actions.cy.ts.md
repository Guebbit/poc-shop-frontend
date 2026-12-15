---
source: src/modules/notes/tests/e2e/actions.cy.ts
source_sha256: d0196d3fddab3fde0a9ffe8103502b1cda4847d2e85401907d019b33d389c2db
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T11:34:24.538642+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec declaring the note module's failure-path rows for the shared `actionTable` runner. Each row presses a control while its request is answered with a server fault. The page must then show the alert, keep what was typed, and work again once the stub is removed. The file's own docs call it the table a new module copies.

## Key elements
- `EDITOR_PUBLISHED`: pinned id `65e1a0000000000000000e01` of the editor's seeded published note. The a11y sweep edits the same note.
- `actionTable('note', [...])`: the only call. It registers five rows, all with persona `editor`.
  - **Create** (`kind: 'form'`): at `/en/notes/create`, types a title and body, then submits. Intercepts `POST **/notes`. Expects alert `note-create-error` with message "The create failed".
  - **Edit** (`kind: 'form'`): at `/en/notes/<id>/edit`, waits for the title to be non-empty, appends " (edited)", then clicks `note-submit`. Intercepts `PATCH **/notes/<id>`. Expects alert `note-edit-form-error` with message "The save failed".
  - **List delete** (`kind: 'row'`): at `/en/notes`, clicks the first `row-delete`, then the dialog confirm. Intercepts `DELETE **/notes/*`. Expects alert `notes-list-row-action-error` with message "The delete failed". `listed` is `[data-test=list-row]`.
  - **Detail delete** (`kind: 'row'`): at `/en/notes/<id>`, clicks `note-delete`, then confirms. Intercepts `DELETE **/notes/<id>`. Expects alert `note-target-delete-error`. `listed` is `[data-test=note-delete]`.
  - **Status move** (`kind: 'row'`): at `/en/notes/<id>`, clicks `note-move-archive`. Intercepts `POST **/notes/<id>/archive`. Expects alert `note-target-status-error` with message "The move failed". `listed` is `[data-test=note-status-actions]`.
- Row fields used:
  - `name`, `persona`, `route`
  - optional `prepare` and `trigger` callbacks
  - `intercept` (`method`, `url`, `operation`)
  - `kind`, `alert`, `message`
  - `control` (form rows) or `listed` (row rows)

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner consumes the rows. This file supplies only data and Cypress selector callbacks, with no test logic of its own.

## Notes
- `form` rows set `control` (the submit selector). `row` rows set `listed` (the element that must stay on the page).
- `intercept.operation` holds the API path template, for example `/notes/{id}`, next to the concrete `url` glob.
- Selectors use `data-test` attributes, except the create form's `form button[type=submit]`.
- All routes are under the `/en` locale.
