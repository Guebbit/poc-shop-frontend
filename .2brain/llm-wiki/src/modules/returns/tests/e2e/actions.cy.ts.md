---
source: src/modules/returns/tests/e2e/actions.cy.ts
source_sha256: a4d5329ae860a4c8d909eb4dd2938c6480d986f67052d5e4a2a810b151348f08
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T12:37:29.550049+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/e2e/actions.cy.ts

## Purpose
Cypress end-to-end spec for the returns module's failure path. It feeds one row into the shared `actionTable` runner. The row covers a buyer's withdrawal that gets a server fault. The expected outcome is that the withdraw button stays, an alert is shown, and a retry succeeds.

## Key elements
- `actionTable('returns', [...])` is the only call. It registers the returns module's action rows with the shared runner.
- The single row is named "a failed withdrawal keeps the button and shows the alert, and a retry succeeds". Its fields:
  - `persona: 'user'` is the actor.
  - `route` resolves `cy.subjectId('order.paid')` and visits `/en/orders/<id>`.
  - `trigger` clicks `[data-test=withdraw-button]`, then `[data-test=app-dialog-confirm]`.
  - `intercept` targets `POST **/returns`, with `operation: '/returns'`.
  - `kind: 'row'`.
  - `alert: 'withdraw-error'` and `message: 'The withdrawal failed'` give the expected alert and its text.
  - `listed: '[data-test=withdraw-button]'` is the element that must still be present after the failure.

## Relationships
- It imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner owns the actual test logic. This file supplies only declarative row data.
- The file doesn't show how the runner uses fields such as `intercept`, `kind` or `listed`. Check `action-table.ts` for those semantics.

## Notes
- The row uses the `order.paid` subject through the custom `cy.subjectId` command. That command is defined elsewhere.
- Only the failure row is declared here. The module doc says this file holds the module's failure rows.
