---
source: tests/e2e/specs/journeys/cu29-the-order-answer-got-lost.cy.ts
source_sha256: e3157c901c35ba8fc8502ff733ad7d52cdd331e3e91fab135d00a3dafc3ff6ad
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:58:24.447323+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu29-the-order-answer-got-lost.cy.ts

## Purpose
A Cypress end-to-end journey (CU29) that checks checkout idempotency. The server places an order but the response is replaced with a 502, so the browser reports a failure. When the customer presses "Place order" again, the second request must return the first order instead of creating another. The file declares `// requires-module: account, cart, inventory, orders, products`.

## Key elements
- `OrdersPage` — local interface for the `/orders` list response (`items`, `meta.totalItems`).
- `orderCount()` — helper that calls `GET /orders?pageSize=1` as `user` through `cy.apiAs` and yields `meta.totalItems`, or 0 if there is no page.
- `describe('CU29 · …')` — has a `beforeEach` and one test, "lets the customer press again, and the second press is the first order, placed once".
- `beforeEach` — runs `cy.visit('/en')`, then `cy.restore()`, then `cy.visit('/en')` again.
- Test flow:
  1. Log in as `user`, add `product.rich` to the cart, go to the cart, pick the `pickup` shipping method (no address needed), and record the order count.
  2. Install a `cy.intercept` on `POST **/cart/checkout`. It records each request's `idempotency-key` header and JSON body. On the first request only, it uses `request.on('response', r => r.send(502))`. The real server therefore applies the request and only the answer is swapped.
  3. Click checkout and assert `cart-checkout-error` appears. Read the order count back through the API and assert it is `before + 1`.
  4. Click checkout again and assert `#order-target` exists, meaning the customer landed on the order.
  5. Assert the order count is still `before + 1`. Assert two requests were captured, the first had a non-empty key, and the second deep-equals the first (same key and body). Assert the cart UI has no `cart-item` and `GET /cart` returns zero items.

## Relationships
- Imports `addToCartFromStorefront` from `tests/support/e2e/steps.ts` to put the product in the basket via the storefront.

## Notes
- The network is not stubbed in the sense of faking the backend. `cy.intercept` lets the real request through, so the backend applies it. Server-side effects are verified through the API, not through what the page shows.
- No payment is made, so no card budget is spent.
- The file's doc comment refers to CU28 as using the same approach.
- `orders.before` is stored in an object and set inside a `.then`, so it is read later in the Cypress command queue.
