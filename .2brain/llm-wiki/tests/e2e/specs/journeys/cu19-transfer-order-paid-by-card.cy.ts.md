---
source: tests/e2e/specs/journeys/cu19-transfer-order-paid-by-card.cy.ts
source_sha256: 614d5bd876d2c773aa5aa169a2868565387b13cbeb1757a8945bccc22d0d44dd
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:56:08.687325+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu19-transfer-order-paid-by-card.cy.ts

## Purpose
Cypress end-to-end journey "CU19": a customer checks out by bank transfer, then changes their mind and pays the same order by card. It checks that card payment settles the order, that the order's own payment method becomes card, and that an admin who finds the order by its transfer (RF) reference sees a paid order with no offline-payment form. The file declares `requires-module: account, cart, delivery, inventory, orders, payments, products`. It spends one card confirm, as `user`.

## Key elements
- `OrderLike` (interface): the slice of an order the test reads (`status`, `paymentMethod`).
- `describe('CU19 · …')` with a single `it` that runs the whole story in `cy.step` stages.
- `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Stage 1, checkout by transfer:
  - Logs in as `user`.
  - Adds `product.rich` to the cart.
  - Picks the `pickup` shipping method (no address needed) and the `bank_transfer` payment method, then checks out.
  - Asserts the order page shows the transfer instructions panel, "Bank transfer" as the payment method, and no invoice download.
- Stage 2, pay by card instead:
  - Asserts the card form (`payment-method-select`) is offered beside the transfer panel.
  - Reads the order id from the URL.
  - Reads the transfer reference with whitespace stripped.
  - Pays with `cy.payWith('Card that pays')`.
- Stage 3, paid-order checks:
  - Payment status shows "Succeeded".
  - The transfer panel and card form are gone.
  - The invoice download is present.
  - The payment method reads "Card".
  - `GET /orders/:id` via `cy.apiAs` returns `status: 'paid'` and `paymentMethod: 'card'`.
- Stage 4, admin lookup:
  - Switches to `admin` and searches the saved reference on `/en/sales/orders`.
  - Expects a redirect to `/orders/:id/edit`.
  - Asserts the refund-only button is enabled and the `record-offline-payment-form` is absent.
  - Revisits the customer order page and confirms "Succeeded" and "Card".

## Relationships
- Imports `addToCartFromStorefront` and `idFromLocation` from `tests/support/e2e/steps.ts`. The first adds the product to the cart from the storefront. The second extracts the order id from the current URL.

## Notes
- The transfer reference is captured before paying, because the transfer panel disappears once the card payment lands.
- The test checks both the UI and the API for the payment method, so the order's own `paymentMethod` must change to `card`. It must not keep the checkout choice of bank transfer.
- Selectors use `data-test` attributes, plus the ids `#order-target` and `#order-edit-page`.
- Besides the imported helpers, the test calls custom Cypress commands (`cy.step`, `cy.restore`, `cy.loginAs`, `cy.switchUser`, `cy.goToCart`, `cy.payWith`, `cy.apiAs`). They are not defined in this file.
