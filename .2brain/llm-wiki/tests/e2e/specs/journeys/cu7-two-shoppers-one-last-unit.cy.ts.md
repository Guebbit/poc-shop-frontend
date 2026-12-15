---
source: tests/e2e/specs/journeys/cu7-two-shoppers-one-last-unit.cy.ts
source_sha256: 7e364dbe2560964021347749af1f9c8acff0ced6f2e8d4047b235bcf90c7ffd0
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:01:55.246431+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu7-two-shoppers-one-last-unit.cy.ts

## Purpose
A Cypress end-to-end journey (CU7) covering contention for the last unit of a product. Two shoppers both have that unit in their cart. The first checks out and the system holds the unit. The second shopper's cart then shows the line as "Sold out" and disables checkout. When the first shopper cancels, the hold is released and the second shopper's next checkout succeeds. The file declares `// requires-module: account, cart, inventory, orders, products`.

## Key elements
- `ProductLike` is a local interface with only `available: number`, the slice of the inventory level the test reads.
- `expectAvailable(productId, units)` calls `GET /inventory/levels/{productId}` as `admin` and asserts `available` equals `units`. It is used to check the exact count instead of reading it off the page.
- The `describe` block runs a single `it`. Its `beforeEach` visits `/en`, restores the seeded state, then visits `/en` again.
- The test flow, split into steps:
  1. Both shoppers have the last unit in their cart. The `user` adds it through the storefront. `secondUser` adds it through `POST /cart/items`. Available is 1.
  2. The customer picks `pickup` shipping and checks out, and the order page appears (`#order-target`). Available drops to 0.
  3. The customer's product page shows "Sold out" in `[data-test=product-stock]`.
  4. `secondUser` also sees "Sold out" on the product page. In the cart, the line's `cart-line-availability` shows "Sold out" with `data-availability="sold-out"`, and `cart-checkout` is disabled.
  5. The customer cancels the order through `order-cancel` and `app-dialog-confirm`. Available returns to 1 and the stock flag no longer says "Sold out".
  6. `secondUser` checks out successfully, and available is 0.

## Relationships
- Imports `addToCartFromStorefront` and `idFromLocation` from `tests/support/e2e/steps.ts`. The first adds the low-stock product to the customer's cart through the storefront. The second extracts the new order's id from the browser location after checkout.

## Notes
- The product is the seeded low-stock subject.
- `secondUser` is a seeded customer. Their address book already holds the billing address the invoice needs. That is why choosing `pickup` alone enables checkout for both shoppers.
- Adding to a cart reserves nothing. Only checkout holds stock, so both carts can contain the last unit.
- The product page's stock flag follows the hold and the release. Every stock write clears the server cache and the browser revalidates the page.
