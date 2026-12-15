---
source: tests/e2e/specs/journeys/fr2-back-button-after-paying.cy.ts
source_sha256: c6ddf4f722f418f79a80bbf5b306f537e8b9445aaa29c2223c44c9462b933768
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:04:50.652387+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr2-back-button-after-paying.cy.ts

## Purpose
A Cypress end-to-end journey (FR2) that checks what happens when a customer pays by card and then presses Back, Forward, and reloads. After checkout, the cart must not come back, the order page must still show as paid with no way to pay again, and the API must hold exactly one settled payment for the order. It spends one card confirmation of the customer's hourly budget. The file is tagged `requires-module: account, cart, orders, payments, products`.

## Key elements
- `PaymentLike` is a local interface for the part of a payment the test reads: `status` and `amount`.
- `describe('FR2 · The Back button after paying')` holds a single test with a `beforeEach`.
- `beforeEach` visits `/en`, calls `cy.restore()`, empties the user's cart via `DELETE /cart/items`, and visits `/en` again. This guarantees the only cart line is the test's own.
- The test runs these steps:
  1. Log in as `user`, add one `product.inStock` through the API, open the cart, choose the `pickup` shipping method (no address needed), and check out.
  2. Pay with `cy.payWith('Card that pays')` and assert the payment status shows "Succeeded" and the submit button is gone.
  3. Press Back. The cart page must exist but have no items, no checkout button, and no nav badge on the pinned Cart link.
  4. Press Forward. The path must be `/en/orders/<orderId>`, the status must still be "Succeeded", and neither the submit button nor the method select may exist.
  5. Reload and repeat the UI assertions. Then check via the API that the payment status is `succeeded`, the order status is `paid`, and the cart has zero items.

## Relationships
Imports two helpers from `tests/support/e2e/steps.ts`:
- `idFromLocation()` reads the order ID from the current URL after payment.
- `paymentOfOrder<PaymentLike>('user', orderId)` fetches the order's payment for the final API assertion.

## Notes
- The test also relies on custom Cypress commands (`cy.apiAs`, `cy.loginAs`, `cy.subjectId`, `cy.goToCart`, `cy.payWith`, `cy.step`, `cy.restore`). They are not defined in this file.
- The test depends on `data-test` selectors (`cart-item`, `cart-checkout`, `payment-status`, `payment-submit`, `payment-method-select`, `shipping-method-pickup`) and on `#order-target` and `#cart-page`.
- The API assertions use `?.` and `?? []`, so a missing payment, order, or cart items fails the assertion rather than throwing.
