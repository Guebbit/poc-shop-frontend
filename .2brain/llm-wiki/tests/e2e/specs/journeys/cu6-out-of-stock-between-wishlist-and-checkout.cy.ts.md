---
source: tests/e2e/specs/journeys/cu6-out-of-stock-between-wishlist-and-checkout.cy.ts
source_sha256: 98c8f9bfb85a71558eee88d490788475427f5b742304ee098fb56c4cdbd9baf8
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:01:39.286864+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu6-out-of-stock-between-wishlist-and-checkout.cy.ts

## Purpose
Cypress end-to-end journey "CU6". It covers a product that goes out of stock after a customer has put it in both the cart and the wishlist. The spec checks that the wishlist and cart both flag the product as "Sold out" and that checkout is held back. It also checks that removing the sold-out line lets the rest of the basket be ordered. The file header says the server-side refusal for a shortfall the page hadn't seen is covered by the cart view's stale-refusal spec. This journey doesn't exercise that path, because the page never offers a click that could reach it.

## Key elements
- **`requires-module` header comment**: lists the modules the journey needs: account, cart, inventory, orders, products, wishlist.
- **`ProductLike`**: a local interface with only `available: number`. It types the inventory level responses.
- **`describe` / single `it`**: one test with `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again. The `it` is organised into `cy.step(...)` phases:
  1. Log in as `user`. Add `product.rich` to the cart from the storefront. Then search for and open `product.barebones`, add it to the cart, and save it to the wishlist.
  2. As `admin`, GET `/inventory/levels/{id}` for `product.barebones`. Assert that units are free. POST `/adjust` with `delta: -free` and the note "CU6 stocktake". Re-GET and assert `available` is 0.
  3. On `/en/wishlist`, assert the item's `wishlist-line-availability` has `data-availability="sold-out"`. Click move-to-cart. Assert the item is still in the wishlist and that the cart still has 2 lines.
  4. In the cart, pick the `pickup` shipping method, which needs no address. Assert the line shows "Sold out" with `data-availability="sold-out"` and that `cart-lines-need-attention` exists. Assert `cart-checkout` is disabled and that no `checkout-shortfall-line` appears.
  5. Remove the sold-out line and assert one line remains. Click the now-enabled checkout. Assert `#order-target` exists. Read the order id from the URL and GET `/orders/{id}` as `user`. Assert it has exactly one item.

## Relationships
- Imports `addToCartFromStorefront`, `idFromLocation` and `searchAndOpenProduct` from `tests/support/e2e/steps.ts`. These are the shared UI-step helpers for adding to the cart, searching for and opening a product, and extracting an id from the current location.

## Notes
- The journey also uses custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.step`, `cy.subjectId`, `cy.subjectProduct`, `cy.apiAs`, `cy.goToCart`). They aren't imported here and their definitions aren't shown in this file.
- Selectors are `data-test` attributes. Availability is asserted through the `data-availability` attribute and, in the cart, also through the visible text "Sold out".
- The test visits `/en/products` before searching, so the earlier category filter is cleared and the search box can find the second product.
- Stock is zeroed through the admin inventory API, not the UI, and the test asserts the new level before moving on.
- Moving a sold-out wishlist item adds nothing and the item stays saved. The file header also mentions a warning, but the test doesn't assert it.
