---
source: tests/e2e/specs/journeys/cu20-too-many-unpaid-orders.cy.ts
source_sha256: 88480966e685145c7168754809c51c3d727f928e964036cd9e13dd32f771cc9f
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-19T12:05:37.853123+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu20-too-many-unpaid-orders.cy.ts

## Purpose
Cypress end-to-end journey "CU20 · Too many unpaid orders". It checks that the shop caps how many unpaid (open) orders one account can hold, whatever the payment method. The default cap is two, and the seeded `user` customer already has one open order. The spec checks that a third order is refused with a readable message and links to the open orders, and that the cart survives the refusal. It then checks that cancelling an open order frees a slot, so the same basket can be checked out by card and paid.

## Key elements
- `// requires-module:` header: declares the modules the journey needs (account, cart, inventory, orders, payments, products).
- `OrderLike` / `OrdersPage`: minimal local types for the orders list response. They read only `status` and `items`.
- `openOrders()`: calls `GET /orders?pageSize=100` as `user` and yields the number of orders whose status is `pending`.
- `putInCart()`: visits `/en/products` and adds `product.rich` through `addToCartFromStorefront`. It starts from a fresh list so a category chip clicked earlier isn't toggled off.
- `checkoutByBankTransfer()`: puts the product in the cart, goes to the cart, picks `pickup` shipping and bank-transfer payment, and clicks checkout. Pickup needs no address.
- The single `describe`/`it` runs these steps in order:
  1. Starts with one open order and opens a second by transfer. The test asserts the transfer instructions panel, then reads the new order id with `idFromLocation`.
  2. A third order by transfer is refused. `cart-open-orders` contains "unpaid orders", there are 2 `cart-open-order-link` entries, the cart still has 1 item, and the open count stays at 2.
  3. The same checkout by card is refused the same way, which shows the cap is per account.
  4. Cancels the second order through the order page and the `app-dialog-confirm` dialog. The open count drops to 1, and checkout by card now succeeds, returning it to 2.
  5. Pays with "Card that pays" and expects the payment status "Succeeded". The open count returns to 1.
  6. A new bank-transfer checkout works again, returning the count to 2.

## Relationships
- Imports `addToCartFromStorefront` and `idFromLocation` from `tests/support/e2e/steps.ts`. The first adds the product to the cart. The second extracts the created order's id from the current location.

## Notes
- The test spends one card confirm, as `user`.
- `beforeEach` visits `/en`, resets state, then visits `/en` again.
- Card selection clicks the `label` inside `[data-test=payment-method-card]`, not the wrapper. The wrapper's centre can be empty space, so clicking it can miss.
- The spec counts only `pending` orders as open, and fetches at most 100 (`pageSize=100`).
- The docs say a bank transfer holds stock for a week, which is why unpaid orders are capped.
- Besides the imported helpers, the spec calls custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.apiAs`, `cy.goToCart`, `cy.step`, `cy.payWith`) that are not defined in this file.
