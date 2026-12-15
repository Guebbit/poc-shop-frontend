---
source: src/modules/locales/tests/e2e/actions.cy.ts
source_sha256: 2fda35bd5cc5eb066432c45656fc3d735e81d86a647c8a3c2c0d4bfe266b3710
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T11:26:26.414894+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec for the languages (locales) page that covers failure paths. It declares two scenarios, registering a language and deleting one, where the server answers with a fault. It checks that the UI keeps its state, shows an error alert, and lets a retry succeed. It does this by passing the scenarios to the shared `actionTable` runner.

## Key elements
- `actionTable('locales', [...])`: the only call in the file. It takes a group name and a list of scenario configs.
- **Registration scenario** (`kind: 'dialog'`):
  - `prepare` opens the create dialog and types tag `de`, name `German` and native name `Deutsch`.
  - `trigger` clicks `language-save`.
  - The intercept is `POST **/locales`, operation `/locales`.
  - The expected alert is `language-form-error`.
  - The `dialog` selector is `[data-test=language-form]` and the `control` selector is `[data-test=language-save]`.
  - The scenario name says the dialog and the typed values must survive the failure, and a retry must succeed.
- **Delete scenario** (`kind: 'row'`):
  - `trigger` clicks `row-delete` on the `ja` row, then clicks `app-dialog-confirm`.
  - The intercept is `DELETE **/locales/*`, operation `/locales/{locale}`.
  - The expected alert is `locales-list-delete-error`.
  - The `listed` selector is `[data-test=row-delete]`, which checks that the row is still listed.
- Both scenarios use the `editor` persona and the route `/en/locales`.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner supplies the test harness, which covers persona login, route visit, request interception and the failure-then-retry flow. This file supplies only the per-scenario data and the UI steps (`prepare`, `trigger`).
- The `intercept` fields (`method`, `url`, `operation`) are what the runner uses to fault the matching request.

## Notes
- The delete scenario is pinned to the `ja` row. A source comment explains that any other row could be a live seeded language.
- The meaning of `kind` (`dialog` or `row`) and the exact fault and retry mechanics live in `action-table.ts`, not here.
