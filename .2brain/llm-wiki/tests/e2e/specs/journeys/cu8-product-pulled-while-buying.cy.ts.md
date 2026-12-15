---
source: tests/e2e/specs/journeys/cu8-product-pulled-while-buying.cy.ts
source_sha256: 4ec5685c147aae520c7985bd6f3f7100eceac48e2e158f6f583ccc024bb976cb
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:02:10.128208+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu8-product-pulled-while-buying.cy.ts

## Purpose
A Cypress end-to-end journey (CU8) that checks what a customer sees when an editor takes a product off sale while the customer is part-way through buying it. It covers two paths that end differently: soft delete and deactivation. The editor acts through the API. The customer's pages are what the test checks. The file declares `requires-module: account, cart, inventory, orders, payments, products, wishlist`.

## Key elements
- **`CartLike`** is a local interface for the slice of a cart the test reads (`items: unknown[]`).
- **Test 1, soft delete:**
  - The customer logs in as `user` and has `product.inStock` in both the cart and the wishlist. The seeded customer already saves it in the wishlist, so the test only adds it to the cart.
  - The editor sends `DELETE /products/:id`. After a reload, both the cart line and the wishlist item are gone.
  - The editor sends `POST /products/:id/restore`. The product page shows the title again. The wishlist item stays gone, and `GET /cart` returns zero items.
- **Test 2, deactivation:**
  - The customer adds `product.barebones` to the cart, picks the `pickup` shipping method (no address needed), and checks out. This leaves a pending order.
  - The editor sends `PATCH /products/:id` with `{ active: false }`.
  - `GET /orders/:id` still reports `pending`. Paying with `Card that pays` shows `Succeeded` in `payment-status`.
  - The test ends by setting `active: true` again to "leave the shop as found".
- **`beforeEach`** visits `/en`, calls `cy.restore()`, then visits `/en` again. The test runs against restored seed data.

## Relationships
- It imports `searchAndOpenProduct`, `addOpenProductToCart` and `idFromLocation` from `tests/support/e2e/steps.ts`.
  - The first two find a product by title and put it in the cart.
  - `idFromLocation` reads the order id from the checkout page URL.

## Notes
- Products are found by title through search. In the first test, the product's category shelf is longer than one list page. In the second, the product has no category to narrow by.
- A restore after a soft delete makes the product purchasable again but does not put it back in the cart or wishlist.
- A deactivated product stays on a pending order, because the order treats the product as present from the time it was placed.
- Test 2 re-activates the product at the end of the test body. If an earlier assertion fails, this cleanup doesn't run. Isolation then relies on the `cy.restore()` in `beforeEach`.
