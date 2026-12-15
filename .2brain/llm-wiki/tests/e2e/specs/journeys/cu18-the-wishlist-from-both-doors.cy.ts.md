---
source: tests/e2e/specs/journeys/cu18-the-wishlist-from-both-doors.cy.ts
source_sha256: 80e3f489d0e187c1e294b362d83a4747603a4e08999f56a6fba928f1bdc05be8
context_sha256: 4cbdfd350a1a312233322cdd079f1d887232b32829deee12acfa1a02e2b24521
generated_at: 2026-12-14T13:55:53.377959+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu18-the-wishlist-from-both-doors.cy.ts

## Purpose
A Cypress end-to-end journey (CU18) that checks the wishlist heart is consistent everywhere it appears. A logged-in customer saves a product from a grid card and sees it saved on the detail page and in the wishlist list. They then remove items until the empty state appears, and follow it back to the catalogue. Finally they save two products and move one to a cart that already holds it, and the quantity adds on top. The file header says every claim about the list is read back from the API for the same account, and that nothing here pays. It is gated by `// requires-module: cart, inventory, products, wishlist`.

## Key elements
- `SAVED` / `NOT_SAVED`: the heart's expected text, `"Saved"` and `"Save to wishlist"`.
- `WishlistBody`: a minimal type for the `/wishlist` API response (`items[].productId`).
- `searchProducts(title)`: clears and types the title into the `filter-text` input on the products list, presses Enter, and waits for the matching `product-card`.
- `describe('CU18 …')`: its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The single `it` runs these steps, labelled with `cy.step`:
  1. Save the bottle (`product.barebones`) from its card. It waits on the aliased `POST {apiUrl}/wishlist/items` intercept and expects a 200.
  2. Check the detail page shows `Saved`.
  3. Check the wishlist page, opened via `navigateViaMenu('account', …)`, has 3 items (the bottle plus two already saved).
  4. Remove items one by one down to zero. Check the "Nothing saved yet" empty state and that `GET /wishlist` returns no items. Click "Browse products" and expect `#products-list-page`.
  5. Add the food (`product.rich`) to the cart. Then save the food and the bottle from their cards.
  6. Click move-to-cart on the food. Check one item is left (the bottle), and that `GET /cart` shows the food line with quantity 2.

## Relationships
- `tests/support/e2e/steps.ts`: provides `searchAndOpenProduct` and `addOpenProductToCart`. The test uses them to put the food in the cart.
- The other neighbours (`guest-cart-view.spec.ts`, `movement-ledger.spec.ts`, `product-lines.spec.ts`, `products-list-view.spec.ts`) are module specs for cart, inventory and products. They match the modules in the `requires-module` header. This file doesn't import them.
- Custom Cypress commands used: `restore`, `loginAs`, `subjectProduct`, `env`, `navigateTo`, `navigateViaMenu`, `apiAs` and `step`. They are defined elsewhere in the support code.

## Notes
- The test relies on seeded state. The user starts with two items already in the wishlist, and the count of 3 depends on this.
- The `/en` locale and the `data-test` selectors are hard-coded.
- The cart assertion expects exactly 2 for the food, so the one added earlier plus the moved unit. This only holds if the cart starts without that product.
