---
source: tests/e2e/specs/journeys/cu10-digital-product-alone-and-mixed.cy.ts
source_sha256: f193c094e6b3cab20fcce908f60cfeb2893921919f2ab64d7fcd26424fc85700
context_sha256: 222352738f82baf32ab80c00ce6bcb8f7732aaa480ba1fd8d3812ec309952cbd
generated_at: 2026-12-14T13:54:15.577143+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu10-digital-product-alone-and-mixed.cy.ts

## Purpose
Cypress end-to-end journey "CU10" covering how checkout treats a digital product (a video course) on its own and mixed with a physical one. A digital-only basket asks for no shipping method or address, charges no delivery, and still asks for a billing address. Adding a physical product brings shipping back. The file requires the modules account, cart, delivery, inventory, orders and products. The story stops at the orders the checkout writes, and no payment is made.

## Key elements
- `OrderLike` (interface): the slice of an order the test reads, which is `shippingCost`, `shippingMethod`, `shippingAddress`, `billingAddress` and `items`.
- `beforeEach`: visits `/en`, resets the seed, then visits `/en` again. Each case starts from a freshly restored seed.
- **Case 1, course alone:**
  - The cart shows `cart-no-shipping`. It has no shipping selector, shipping address picker or shipping cost.
  - The billing picker exists, has no "same as shipping" option, and has one radio checked by default.
  - The order page has no shipping line, no shipping address and no no-withdrawal notice, but it has a billing address.
  - The API order has `shippingMethod` null, `shippingCost` 0, `shippingAddress` null and a string `billingAddress.street`.
- **Case 2, course plus made-to-order bowl** (`product.noWithdrawal`):
  - Shipping returns: the user picks `standard`, the address picker shows, and billing "same as shipping" is checked.
  - The cart's items total must exceed the free-shipping line of 100.00, because the whole basket counts toward standard's free-from-100 threshold.
  - The order's shipping equals the cart's quoted shipping and is 0.
  - Exactly one line carries the no-withdrawal notice.
  - Via the API, the method is `standard`, there are 2 items, and billing deep-equals shipping.
- **Case 3, stale shipping choice:** the user picks standard with the bowl and course in the cart, then removes the bowl. The cart reverts to `cart-no-shipping`, and checkout succeeds with no shipping line or shipping address on the order.

## Relationships
- `tests/support/e2e/steps.ts` supplies `addToCartFromStorefront`, `centsOf` and `idFromLocation`. It also supplies a `cents` export, which the file imports from this module. `scripts/e2e/cents.ts` is a listed neighbor, but the file never imports it directly.
- `centsOf` reads a selector's amount in cents. `cents` converts a price string. `idFromLocation` extracts the order id from the URL for the API check.

## Notes
- The cart total is stored in a shared object (`cart`) filled in `.then` callbacks, so the order-page assertions can compare against the quoted shipping.
- The file relies on custom Cypress commands it does not define: `restore`, `loginAs`, `goToCart`, `step`, `apiAs` and `subjectProduct`.
- The checkout click uses `{ force: true }` in cases 2 and 3. The add-to-cart toasts cover the button at the foot of the page, and `not.be.disabled` still guards the click.
- Product fixtures are referenced by key (`product.digital`, `product.noWithdrawal`), not by hard-coded titles. Case 3 looks the bowl's title up with `subjectProduct`.
- The no-withdrawal notice is tied to `product.noWithdrawal` (EU Art. 16(c)). The digital line must not carry it.
