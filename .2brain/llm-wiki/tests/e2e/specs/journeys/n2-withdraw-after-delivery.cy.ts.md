---
source: tests/e2e/specs/journeys/n2-withdraw-after-delivery.cy.ts
source_sha256: 7db664bcbe9099e87ce70caf331fed43d12d5c63a22e71cec021f048d19a431c
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:09:49.892393+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/n2-withdraw-after-delivery.cy.ts

## Purpose
Cypress end-to-end journey "N2 · Withdraw after delivery". A customer withdraws from an already-delivered order (EU Consumer Rights Directive Art. 9). The withdrawal opens an `approved` return, the warehouse receives the goods and keeps a fixed handling deduction (Art. 14(2)), and the rest of the money, delivery included, is refunded to the card. The test checks the exact amounts: refund = paid − deduction.

## Key elements
- `DEDUCTION_CENTS` (300): the handling-damage amount the warehouse keeps back, typed into the receive form as `3.00`.
- `PaymentLike` / `ReturnLike`: minimal interfaces for the payment fields (`status`, `displayStatus`, `amount`, `amountRefunded`) and return fields (`status`, `reason`) that the test reads.
- `describe('N2 · Withdraw after delivery')` with one `it`. `beforeEach` visits `/en`, runs `cy.restore()`, then visits `/en` again.
- The `it` uses the seeded subject `order.withdrawal-open` (delivered a day ago by standard shipping, so inside the window whatever period is configured). It runs these steps:
  1. As `user`, it sees the withdrawal panel and the "until" date, with no return yet. It records the paid amount in cents from the payment API.
  2. The withdraw button asks for confirmation. Nothing happens until the dialog is confirmed.
  3. One return appears, and the API shows it as `approved` with reason `withdrawal`.
  4. As `warehouse`, it checks there are no approve or decline controls, enters the deduction and receives the return. The displayed refund must equal `paid − 300`, and the return becomes `closed`.
  5. The inventory ledger shows a "Restock" movement linked to the order.
  6. The payment's `amountRefunded` equals `paid − 300`, its `displayStatus` is not `refunded`, and one credit note exists.
  7. Back as `user`, the withdraw button is disabled with a blocked reason beside it. The page shows the partial-refund marker and one credit-note row, and the order number matches the API.
  8. Two mails are checked: "We received your withdrawal" and "Your return was refunded".

## Relationships
Imports its helpers from `tests/support/e2e/steps.ts`:
- `paymentOfOrder`: fetches the order's payment, used by both `user` and `admin`.
- `eventually`: polls until the refund shows up on the payment.
- `centsOf`: reads the on-screen refund in cents.
- `creditNotesOf`: fetches the order's credit notes.
- `idFromLocation` and `orderNumberShown`: read the order id and number from the page.
- `orderMailTo`: asserts a mail was sent for the order.

The `cy.*` custom commands (`subjectId`, `loginAs`, `switchUser`, `apiAs`, `step`, `restore`) are used here but defined elsewhere.

## Notes
- The file header declares `requires-module: account, delivery, inventory, orders, payments, returns`.
- The paid amount is captured into a mutable `paid` object inside a Cypress chain and read later, so the value is only valid once that command has run.
- The refund is asserted twice over: from the UI (`return-refund`) and from the payment's `amountRefunded`. This is meant to catch rounding errors and a forgotten delivery charge.
- The comment contrasts this with N1, a pre-delivery withdrawal with nothing to send back. Here the withdraw button stays visible but disabled after the return.
