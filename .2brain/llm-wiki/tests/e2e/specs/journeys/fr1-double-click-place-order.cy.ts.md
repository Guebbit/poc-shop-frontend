---
source: tests/e2e/specs/journeys/fr1-double-click-place-order.cy.ts
source_sha256: f5031535af76bbea4de4688686c14b1ad7e7e656e6890787f8ca5c022a42155c
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:02:38.254122+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr1-double-click-place-order.cy.ts

## Purpose
A Cypress end-to-end journey (FR1) covering a customer who double-clicks "Place order" on a slow connection. It checks that only one order is created. The button is disabled while the first request is in flight, and every checkout request carries the same non-empty `Idempotency-Key`. Nothing is paid, so no card budget is spent. The file declares `// requires-module: account, cart, inventory, orders, products`.

## Key elements
- `CHECKOUT_DELAY_MS` (1500): how long the checkout response is delayed, so the "in flight" state can be observed.
- `OrdersPage`: the shape of the orders list response (`items`, `meta.totalItems`).
- `orderCount()`: calls `GET /orders?pageSize=1` as `user` and yields `meta.totalItems`, or 0 if the page is missing.
- The `describe` block's `beforeEach` visits `/en`, restores state, then visits `/en` again.
- The single `it` runs these steps:
  1. Log in as `user`, add `product.rich` to the cart from the storefront, open the cart, and choose the `pickup` shipping method, which needs no address. Then record the starting order count.
  2. Intercept `POST **/cart/checkout`. The intercept records each request's `idempotency-key` header and delays the response by 1.5 s. Then `dblclick()` the checkout button.
  3. Assert that the button is disabled while the request is in flight.
  4. Wait for `#order-target`. Assert that at least one request was sent, that every key is non-empty, and that all keys are identical. Assert that the order count is `before + 1` and that no `cart-item` remains.

## Relationships
- Imports `addToCartFromStorefront` from `tests/support/e2e/steps.ts` to put the product in the basket.

## Notes
- The test passes if the page sends only one request or sends several with a shared key. It asserts "at least one request, one distinct key" and does not require a duplicate to be sent.
- The "before" count is stored in a mutable object (`orders.before`) and filled in asynchronously from the Cypress chain. It is read later inside `orderCount().should(...)`.
- The test selects elements by `data-test` attributes (`shipping-method-pickup`, `cart-checkout`, `cart-item`) and by the `#order-target` id.
