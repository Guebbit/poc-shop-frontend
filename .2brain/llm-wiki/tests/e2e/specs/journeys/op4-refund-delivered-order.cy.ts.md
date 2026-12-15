---
source: tests/e2e/specs/journeys/op4-refund-delivered-order.cy.ts
source_sha256: 2c1ea52a74bb7b7f334e83fd64cebed5e5c753e59ffc63e220d70fca4c75d067
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:17:02.730240+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op4-refund-delivered-order.cy.ts

## Purpose
Cypress end-to-end journey "OP4 · A return: refund a delivered order". It verifies that a moderator can refund the money on an already delivered order without changing the order itself, and that the customer then sees the refund, a credit note, and a refund email. It is tagged `requires-module: account, orders, payments`.

## Key elements
- `PaymentLike` / `OrderLike`: local interfaces typing only the fields this story reads (payment `displayStatus`, `status`, `amount`, `amountRefunded`; order `status`).
- `describe('OP4 · …')` with a `beforeEach` that visits `/en`, restores state, then visits `/en` again.
- The single `it` walks through these steps, using the `order.delivered` subject (a card-paid order):
  1. As `moderator`, open `/en/orders/{id}/edit`. `button-refund-only` is enabled, while `button-cancel-only` and `button-cancel-and-refund` are disabled. The payment is `succeeded` with nothing refunded.
  2. Click refund only. No `order-edit-actions-error` appears, the refund button becomes disabled, and the payment shows `displayStatus` `refunded` with `amountRefunded` equal to `amount`.
  3. Via the API, the order is still `delivered`, and exactly one credit note exists.
  4. Switch to the `user` and open `/en/orders/{id}`. `payment-status` contains "Refunded", `order-fulfillment-status` exists, and there is one `order-credit-note-row`.
  5. The customer is mailed "Your refund has been issued".

## Relationships
Imports three helpers from `tests/support/e2e/steps.ts`:
- `paymentOfOrder`: fetches an order's payment as a given role.
- `creditNotesOf`: fetches an order's credit notes as a given role.
- `orderMailTo`: checks that a mail with a given subject went to a user for an order.

## Notes
- The refund moves only money. The page keeps both cancel buttons disabled because a delivered order cannot be canceled.
- The payment and credit-note checks are in `.should(...)` callbacks, so Cypress retries them until they pass or time out.
- The spec also relies on custom Cypress commands (`cy.restore`, `cy.subjectId`, `cy.step`, `cy.loginAs`, `cy.switchUser`, `cy.apiAs`) that are not defined in this file.
