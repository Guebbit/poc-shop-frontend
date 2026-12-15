---
source: tests/e2e/specs/journeys/cu4-card-slow-to-settle.cy.ts
source_sha256: 0ebebafc4ab239063ff85df66d5b455c6527d5a222d90b31cd5f7593d20789cf
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:00:36.371929+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu4-card-slow-to-settle.cy.ts

## Purpose
Cypress end-to-end journey "CU4" for a card payment that the provider answers with "processing" instead of settling immediately (like a bank debit). It checks that the page shows a waiting state: not paid, not failed, and not inviting a second charge. It also checks both endings: the money lands and the customer clicks Finish, or the customer cancels and the payment is refunded. The file requires the modules account, cart, delivery, inventory, orders, payments and products.

## Key elements
- `OrderLike` / `PaymentLike`: minimal interfaces for the API fields the tests read. `PaymentLike` has `displayStatus`, `status`, `amount`, `amountRefunded` and `actions.pay` / `actions.sync`.
- `payWithSlowCard()`: helper that logs in as `user`, adds `product.rich` to the cart from the storefront, and picks the `pickup` shipping method (no address needed). It then checks out, pays with the method "Method that settles later", and returns a chain yielding the order id from the page location.
- Test 1, Finish path:
  - It asserts the Finish button (`payment-finish`) exists and the status reads "Processing".
  - It asserts there is no method selector and no invoice download.
  - Through the API, the order is `pending`, `actions.sync` is true and `actions.pay` is false.
  - The state survives a reload.
  - Clicking Finish makes the status "Succeeded", shows the invoice, and the order becomes `paid` and the payment `succeeded`.
- Test 2, cancel path:
  - It cancels the order while the payment is processing and confirms the dialog.
  - The order becomes `canceled`.
  - It polls with `eventually` until the payment's `displayStatus` is `refunded`, with `amountRefunded` equal to `amount`.
  - The order stays `canceled`.
  - After a reload there is no Finish button, the status reads "Refunded" and there is no invoice.

## Relationships
Imports four helpers from `tests/support/e2e/steps.ts`: `addToCartFromStorefront` (cart setup), `idFromLocation` (reads the order id), `paymentOfOrder` (fetches an order's payment through the API) and `eventually` (retries until a predicate holds).

## Notes
- The file also uses custom Cypress commands (`cy.loginAs`, `cy.goToCart`, `cy.payWith`, `cy.apiAs`, `cy.restore`, `cy.step`). They are not defined in this file.
- `beforeEach` visits `/en`, calls `cy.restore()` to reset state, then visits `/en` again.
- Each test spends one card confirm as `user`.
- The Finish button reflects the server's `actions.sync`, which the confirm response already carries, so the page doesn't need to re-read the payment to show it.
- Cancelling settles and refunds the payment itself. The refund doesn't revive the order, and the test checks this explicitly.
