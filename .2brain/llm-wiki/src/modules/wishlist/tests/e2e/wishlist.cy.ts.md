---
source: src/modules/wishlist/tests/e2e/wishlist.cy.ts
source_sha256: cd1f9ba2dd3ec889d70759e78a5e8afb21e710be0d885e7df298fba176e45290
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:22:30.981895+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/tests/e2e/wishlist.cy.ts

## Purpose
Cypress end-to-end spec for the wishlist module. It covers the heart toggle on the product page, the saved list, and the list's two exits: the move-to-cart button and the per-item link to the product page. It sits inside the module so that deleting the module also deletes its coverage. The tests used to live in a shared storefront spec. The spec runs against the demo profile and, unchanged, against a live profile.

## Key elements
A single `describe('Wishlist')` block. Its `beforeEach` runs `cy.visit('/en')` and then `cy.restore()`. It has five tests:

- **Heart unsaves an already-saved product.**
  - It logs in as `user` and reads the wishlist page to find a product the user has already saved.
  - It maps catalogue titles to ids with `cy.publicProducts()`.
  - It uses a retrying `should` to wait until the first item's `h2` text matches a catalogue title.
  - It then visits that product's page and asserts the toggle reads "Saved". After a click, the toggle reads "Save to wishlist".
- **Heart saves an unsaved product, then unsaves it.**
  - It reads `GET /wishlist` through `cy.apiAs` and picks a catalogue product that is not saved.
  - It intercepts `POST /wishlist/items` as `@save` and `DELETE /wishlist/items/*` as `@unsave`. The API base URL comes from `cy.env(['apiUrl'])`.
  - It asserts a 200 status and the toggle text after each click.
- **Each saved item links to its own product page.**
  - It clicks the first `[data-test=wishlist-item] h2 a` link.
  - It asserts that `#product-target` exists and contains the title.
- **Lists saved products and moves one to the cart.**
  - It reads the item count, clicks the first `wishlist-move-to-cart`, and asserts the count dropped by one.
  - It then checks that `/en/cart` has a `cart-item`.
- **Guarded route.** A guest visiting `/en/wishlist` lands on `#login-page`.

Selectors used: `wishlist-toggle`, `wishlist-item`, `wishlist-move-to-cart`, `cart-item`, `#product-target` and `#login-page`.

## Relationships
The graph lists no neighbors. The file imports nothing. It relies on custom Cypress commands registered elsewhere in the test setup, and they are not visible here. These are `restore`, `loginAs`, `publicProducts` and `apiAs`.

## Notes
- The wishlist API returns product ids, and titles arrive in a second request. Until that request lands, an item's heading shows its id. The tests therefore wait with a retrying `should` instead of reading the text once.
- The tests read their starting state (a saved product, an unsaved product, the item count) instead of assuming seeded values. This keeps them valid against the live profile.
- The link test follows the link instead of building a URL. A link built from the title would 404 for every saved item, and a test that visits an assembled URL would not catch that.
