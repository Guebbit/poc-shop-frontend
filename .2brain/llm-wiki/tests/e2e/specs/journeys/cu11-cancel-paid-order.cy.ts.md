---
source: tests/e2e/specs/journeys/cu11-cancel-paid-order.cy.ts
source_sha256: 50af54084ff9650f2bea4ccf63c43fc6a708b235fff7fa280c89d34de45b0a0f
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:54:31.601485+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu11-cancel-paid-order.cy.ts

## Purpose
A Cypress end-to-end journey (CU11) in which a customer cancels a paid, not-yet-dispatched order. It checks that cancelling asks for confirmation once, then that three things follow: the card is refunded in full, the units return to inventory, and a credit note is issued against the invoice. It also checks that the buyer receives two emails. The story uses the seeded `order.paid`, so it spends no card budget.

## Key elements
- `// requires-module: account, inventory, orders, payments, products`: header declaring the modules the journey depends on.
- `PaymentLike` / `OrderLike`: minimal local interfaces for the payment and order fields the test reads (`displayStatus`, `status`, `amount`, `amountRefunded`, `items[].quantity`).
- `unitsAvailable(productId)`: reads `available` from `GET /inventory/levels/:productId` as `admin`. The shopper's product page shows only in-stock flags, not counts.
- `describe` / `it`: a single scenario. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Scenario steps:
  1. Log in as `user`. Record the shelf count before cancelling and the order's total unit quantity. Assert the order is `paid` and that no credit-note row exists yet.
  2. Click cancel, then decline in the dialog (`app-dialog-cancel`). The order stays `paid`.
  3. Click cancel again and confirm (`app-dialog-confirm`). The cancel button disappears and the order becomes `canceled`.
  4. Poll the payment until `displayStatus` is `refunded` and `amountRefunded` equals `amount`. After a reload the page shows "Refunded".
  5. Check the two emails: "Your order was cancelled" and "Your refund has been issued".
  6. Check that the admin-read stock equals the previous count plus the order's units, and that the product page still shows "In stock".
  7. Check that exactly one credit note exists. The order page lists one `order-credit-note-row`, and the download button is enabled.

## Relationships
- Imports `creditNotesOf`, `eventually`, `orderMailTo` and `paymentOfOrder` from `tests/support/e2e/steps.ts`. These cover polling a value until it satisfies a predicate, fetching the order's payment, asserting the order mail, and fetching the credit notes.

## Notes
- The refund and the credit note are written asynchronously after the cancel request, so the test polls with `eventually` and `creditNotesOf(...).should(...)` instead of asserting immediately.
- Seeded subjects are `order.paid` and `product.rich`.
- Payment creation is not exercised here. The file defers it to other journeys (N1 and CU1).
- Stock is compared as `before + units`, so the test does not depend on absolute inventory values.
