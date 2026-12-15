---
source: tests/e2e/specs/journeys/cu5b-the-cart-changed-behind-an-open-page.cy.ts
source_sha256: ef8cd2341fb8a0e8b2b62676f185af944fc1f50645eb74cb28f3b7f1ad99553b
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:01:19.153522+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu5b-the-cart-changed-behind-an-open-page.cy.ts

## Purpose
A Cypress end-to-end journey (CU5b) covering a cart page that goes stale because the server changed behind it. It has two stories. In the first, another tab (played by an API call) changes a line's quantity, and the open page re-reads the cart when the window regains focus. In the second, the editor reprices a product while the page stays open. "Place order" is then refused, the page shows the new total, and a second press places the order at that total. The file declares `requires-module: account, cart, inventory, products`.

## Key elements
- `describe('CU5b · The cart changed behind an open page')` has two `it` tests. `beforeEach` visits `/en`, restores state, then visits `/en` again.
- **Test 1, "shows the server cart again…"**
  - It adds `product.rich` to the cart, goes to the cart, clicks `cart-increase` and waits for the debounced `PATCH **/cart/items/*` (aliased `step`). It then expects `Quantity: 2`.
  - It sets the quantity to 5 through an API call as `user`.
  - It dispatches a `focus` event on `window` and expects `Quantity: 5`.
- **Test 2, "refuses an order placed at a total the page no longer has…"**
  - It picks the `pickup` shipping method, which needs no address, so checkout becomes enabled. It asserts the displayed total equals the product price in cents.
  - The `editor` PATCHes the product price up by `RAISE_CENTS`.
  - It clicks `cart-checkout` with `{ force: true }` and expects the text "The total changed from". It expects `cart-total` to show the raised total and the path to still contain `/cart`. A `GET /cart` as `user` must still have items.
  - A second click places the order. It expects `#order-target`, then reads the order id from the location and checks via `GET /orders/:id` that `totalPrice` equals the raised total.
- **Constants**
  - `RAISE_CENTS = 1200`.
  - `SHOWN_UNITS = 2`.
  - `OTHER_TAB_UNITS = 5`.
- `ProductLike` and `OrderLike` are minimal local interfaces for the API response slices the test reads.

## Relationships
- It imports four helpers from `tests/support/e2e/steps.ts`:
  - `addToCartFromStorefront` puts a product in the cart through the storefront.
  - `centsOf` turns the text of a selector into cents.
  - `shouldShowCents` asserts on a displayed amount in cents.
  - `idFromLocation` reads the order id from the URL.

## Notes
- The test waits for the debounced quantity PATCH to finish before the "other tab" writes. Without the wait, the page's own request could land after the API write.
- The `focus` event is dispatched by hand to simulate returning to the tab.
- Checkout clicks use `{ force: true }` because toasts from earlier steps can cover the bottom of the page.
- The first refused press is expected to write nothing. The test asserts that the cart still has items and that the URL is still `/cart`.
- The second press succeeds because the page now shows the new total, so it confirms that total.
- Besides the imported helpers, the file relies on custom Cypress commands (`cy.restore`, `cy.subjectId`, `cy.subjectProduct`, `cy.loginAs`, `cy.goToCart`, `cy.apiAs`, `cy.step`) that it does not define.
