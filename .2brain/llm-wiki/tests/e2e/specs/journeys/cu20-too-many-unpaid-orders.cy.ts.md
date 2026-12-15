---
source: tests/e2e/specs/journeys/cu20-too-many-unpaid-orders.cy.ts
generated_at: 2026-12-14T13:56:35.996739+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu20-too-many-unpaid-orders.cy.ts

## Purpose
A Cypress end-to-end journey (CU20) that checks the shop's per-account cap on open unpaid orders, which is two by default. The seeded customer already has one open order. The test shows that a second order goes through and a third is refused with a readable "unpaid orders" message, whatever the payment method. It then shows that cancelling an order frees a slot. The file requires the modules account, cart, inventory, orders, payments and products. It spends one card confirm, as `user`.

## Key elements
- `OrderLike` and `OrdersPage`: minimal types for the order list endpoint's response. Only `status` is read.
- `openOrders()`: calls `GET /orders?pageSize=100` as `user` through `cy.apiAs`. It yields the number of orders whose status is `pending`.
- `putInCart()`: visits `/en/products` fresh, then adds `product.rich` through `addToCartFromStorefront`. A fresh visit avoids a category chip left selected by an earlier step, which would toggle off.
- `checkoutByBankTransfer()`: puts the product in the cart and goes to the cart. It picks `pickup` shipping, which needs no address, and bank transfer, then clicks checkout.
- The single `describe`/`it` runs one long scenario. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.

## Scenario steps
1. Log in as `user`. Assert 1 open order, then place a transfer order, which becomes the second. Assert 2 open orders, and capture its id with `idFromLocation()`.
2. Try a third order by transfer. Assert `cart-open-orders` contains "unpaid orders", there are two `cart-open-order-link` entries, the cart still has one item, and the count is still 2.
3. Switch to card and repeat the same assertions, which shows the cap is per account.
4. Visit the captured order, cancel it and confirm the dialog. Assert the count is 1. Check out by card, which succeeds, so the count is 2.
5. Pay with the "Card that pays" option. Assert `payment-status` contains "Succeeded" and the count drops to 1.
6. Place a new transfer order and assert the count is 2 again, with the transfer instructions panel shown.

## Relationships
- `tests/support/e2e/steps.ts`: provides `addToCartFromStorefront` and `idFromLocation`. `idFromLocation` reads the new order's id for the later cancel step. `addToCartFromStorefront` is used by `putInCart()` to add `product.rich`.

## Notes
- The test also calls custom `cy.*` commands that are not imported in this file, so they come from the Cypress support setup.
- The payment-method radio is clicked through its `label`. The comment says the wrapper that carries `data-test` can have an empty centre, which would break the click.
- The cap assertions rely on the seeded customer starting with exactly one pending order, so the test depends on `cy.restore()` resetting state.
- Only orders with status `pending` count as open.
