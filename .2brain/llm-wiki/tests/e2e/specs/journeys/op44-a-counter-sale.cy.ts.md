---
source: tests/e2e/specs/journeys/op44-a-counter-sale.cy.ts
source_sha256: f2aadcea6cf02ed4779a1bfdbc9eafbda0628864dcf341e7a695dd2f96e28d54
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:17:57.624426+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op44-a-counter-sale.cy.ts

## Purpose
A Cypress end-to-end journey (OP44) covering a counter sale to a walk-in buyer with no account. Staff create an order through the "New order" screen, record cash on it, ship it without a tracking code, mark it delivered, and the order must end up delivered, paid, and with no `userId`. The spec exists to prove the new order-creation screen leads into the order page's existing payment and shipping flows, and that "no account" persists through to the stored order.

## Key elements
- `// requires-module:` header: declares the modules this spec needs (account, delivery, inventory, orders, payments, products).
- `RECEIPT_EMAIL`: the receipt address (`counter-sale@example.com`), used because a walk-in has no account to take an address from.
- `OrderLike`: a minimal interface (`id`, `status`, optional `userId`, `email`) for the parts of an order the test reads.
- `describe('OP44 · A counter sale')` with a `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The single `it` walks through these steps:
  1. Creates a product with `cy.createProduct({ title, onHand: 5 })` and logs in as `admin`.
  2. Opens `/en/sales/orders`, clicks `orders-new`, and checks that the walk-in buyer radio is checked and the account selector is absent.
  3. Picks the product, adds a line, enters the email, and submits. It intercepts `POST **/orders` and asserts a 201 response, an `email` matching `RECEIPT_EMAIL`, and no `userId`. It stores the order id as the alias `orderId`, then asserts the URL is `/en/orders/<hex id>`.
  4. Opens `/en/orders/:id/edit`, records an offline `Cash` payment, then uses `cy.apiAs` to assert the order status is `paid`.
  5. Opens `/en/orders/:id`, ships (`open-ship`, `ship-submit`, no tracking code), clicks `mark-delivered`, and asserts via the API that the status is `delivered` and there is still no `userId`.

## Relationships
No graph neighbors; this spec is self-contained and does not import any other file. It drives the app through `data-test` selectors and the `/orders` API.

## Notes
- The product title includes `Date.now()`, so each run's product is unique.
- Only the creation step uses UI-intercepted network data; later status checks go through `cy.apiAs('admin', 'GET', ...)`.
- The `as OrderLike` cast is needed because the intercepted response body is untyped.
