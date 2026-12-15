---
source: tests/e2e/specs/journeys/ps2-the-buyer-preorders.cy.ts
source_sha256: d9477c6ad877eee139eb3a21682176b0f88f62b8f4297046a72cb8e46c656a07
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:19:46.327127+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ps2-the-buyer-preorders.cy.ts

## Purpose
Cypress end-to-end journey "PS2 · The buyer preorders". It checks that a product with a future release date and room in its preorder allowance can be bought like any other product, with "Preorder" shown on the product page, the cart line and the placed order. It also checks that once the allowance is used up and paid for, the next shopper sees "Preorders full" and no add-to-cart button. The header declares it needs the modules `account, cart, inventory, orders, products`. The file says it was written against the live pages and not yet run in a browser, so selectors may need adjusting.

## Key elements
- `unique()`: returns a timestamp-plus-random string, so product names don't collide between runs on one backend.
- `OrderLike`: a minimal interface for the order fields the test reads (`id`, `items[].product.preorder`).
- `beforeEach`: visits `/en`, restores state, then visits `/en` again.
- Test 1, "is offered Preorder, sees it in the cart and reads the date on the order":
  - The editor creates the product through the form with a release date 60 days out.
  - The admin opens the allowance with `PATCH /inventory/levels/{id}` (`backorderLimit: 5`).
  - The customer (`user`) sees an enabled add-to-cart button reading "Preorder" and a `product-release-date` element.
  - The cart line's `cart-line-availability` contains "Preorder".
  - After checkout with the `pickup` shipping method, the order has `product.preorder === true`, and the order page's `order-item-preorder` contains "ships from".
- Test 2, "tells the next shopper 'Preorders full' once the allowance is taken":
  - `preorderOnSale({ releaseInDays: 60, limit: 1 })` sets up a preorder product with room for one.
  - The `user` adds it via the API, checks out, and the admin records a `cash` payment on the order.
  - The `support` user then sees `product-stock` containing "Preorders full", and no `add-to-cart` element.

## Relationships
All imported helpers come from `tests/support/e2e/steps.ts`:
- `createProductThroughTheForm`: creates the product through the UI form.
- `releaseDateIn`: provides the release date.
- `addOpenProductToCart`: adds the open product to the cart.
- `checkoutAs`: places the order as a given user and returns it.
- `preorderOnSale`: sets up the preorder product used in the second test.

## Notes
- The cart and the inventory allowance are set up through API calls, not the UI, apart from the cart-page and order-page assertions.
- The second test pays the order as `admin`, which is what takes the one place in the allowance.
- The spec also uses custom Cypress commands (`cy.step`, `cy.loginAs`, `cy.switchUser`, `cy.apiAs`, `cy.restore`) that are not defined in this file.
