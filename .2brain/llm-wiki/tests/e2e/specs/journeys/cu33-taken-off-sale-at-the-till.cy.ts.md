---
source: tests/e2e/specs/journeys/cu33-taken-off-sale-at-the-till.cy.ts
source_sha256: 760aae4e25d70f8665c0761b21286f3da61cdb8819e6094af561a85e8c92d94d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:59:56.696432+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu33-taken-off-sale-at-the-till.cy.ts

## Purpose
A Cypress end-to-end journey (CU33) checking that the shop never sells what it cannot. A product that is off sale or deactivated must say so on the product card, the product page, the wishlist and the cart. If the editor takes a product off sale behind an open page, checkout must name the offending line, write no order, and let the rest of the basket through once that line is removed. The file declares that it requires the modules `account, cart, inventory, orders, products, wishlist`.

## Key elements
- `CartLike` / `OrdersLike`: minimal local types for the parts of the cart (`items[].productId`) and order list (`items`) that the tests read.
- `NOT_AVAILABLE`: the expected text `'Not available right now'`.
- `ordersHeld()`: Cypress chain that fetches `/orders?pageSize=50` as `user` and yields the order count. It is used to show a refusal wrote no order and a successful checkout wrote exactly one.
- Test 1, off-sale product on every surface:
  - A guest sees the availability marker on the card and the product page, and there is no `add-to-cart` button.
  - The wishlist line has `data-availability="off-sale"`.
  - "Move to cart" adds nothing: the item stays saved and the cart stays empty.
- Test 2, taken off sale behind an open page:
  - The cart holds two lines with pickup shipping.
  - The editor sets `purchasable: false` on one product.
  - Clicking checkout shows a `checkout-shortfall-line` reading `<title>: not available right now`, the order count is unchanged, and both lines remain in the cart.
  - After a reload, the line is marked `off-sale` and the checkout button is disabled.
  - Removing the line enables checkout, and the order goes through (`#order-target`, count +1).
  - Restoring `purchasable: true` and re-adding the product clears the marker.
- Test 3, deactivated behind an open page:
  - The editor sets `active: false` on a product that is in the cart and wishlist, and whose page is open.
  - The add is refused (`add-to-cart-error` appears).
  - After a reload, the cart and wishlist lines carry `data-availability="removed"` and read "No longer available".
  - The product is reactivated at the end.

## Relationships
This file has no dependency-graph neighbors and imports nothing. It is a self-contained spec that runs against the shop's UI and API.

## Notes
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again, so each test starts from restored data.
- Setup and mutations go through the API (`cy.apiAs` as `user` or `editor`), while assertions go through the UI, selected by `data-test` attributes.
- Off sale is treated like sold out at checkout, so the refusal uses the shortfall display.
- A removed line has lost its title, so test 3 finds it by its `data-availability=removed` marker rather than by name.
- Test 3 restores the product to active so the shop is left as found.
