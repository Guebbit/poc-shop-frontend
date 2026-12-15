---
source: tests/e2e/specs/storefront.cy.ts
source_sha256: 458256e1de315e476304e1ba79f7b543cb9d84cbda1b2dd2067933a336bce9fe
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:23:27.931548+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/storefront.cy.ts

## Purpose
Cypress end-to-end spec for the customer-facing storefront added by the customer release: facet chips on the product listing, stock display and add-to-cart on the product page, and cancel / buy-again on the order page. The API enforces its own invariants (public-scope facets, the stock gate, the single order write). These tests check that the pages honour them. The file is tagged `// requires-module: cart, orders, products`.

## Key elements
- `describe('Storefront')`: the top-level suite. Its `beforeEach` visits `/en` and then calls `cy.restore()`.
- **catalogue facets**: calls `cy.publicProducts()` and derives per-category counts from the public list. It picks the category with the lowest count, visits `/en/products`, and calls `cy.showEveryFacet('categories')`. It then checks that the `[data-test=category-chip]` reads `<category> (<count>)`, clicks it, and expects exactly `count` `[data-test=product-card]` elements.
- **product page**: logs in as `user`, resolves `cy.subjectId('product.outOfStock')`, and opens `/en/products/{id}`. It expects a "Sold out" chip and no `[data-test=add-to-cart]` button.
- **order actions**: logs in as `user`, clears the cart with `cy.apiAs('user', 'DELETE', '/cart/items')`, and loads `cy.subjectOrder('order.awaitingTransfer')`. It then runs the following steps on the order page:
  - Cancel via `[data-test=order-cancel]`, then confirm in the app dialog `[data-test=app-dialog-confirm]`.
  - Expect "Order cancelled" and expect the cancel button to be gone.
  - Click `[data-test=order-reorder]`, expect `#cart-page`, and expect a `[data-test=cart-item]` containing the first item's product title.

## Relationships
No graph neighbors. The spec relies on custom Cypress commands and seeded subjects defined elsewhere: `restore`, `publicProducts`, `showEveryFacet`, `loginAs`, `subjectId`, `subjectOrder` and `apiAs`.

## Notes
- The wishlist tests are not in this file. A header comment says they live in a separate module test, `src/modules/wishlist/tests/e2e/wishlist.cy.ts`.
- The chip counts are derived from the public product list instead of being hard-coded. A count that includes products a guest cannot see would therefore fail the test as a scope leak, and the expectation follows the dataset.
- The "Sold out" check comes before the "no button" check. It proves availability has loaded, so a still-loading page cannot pass the negative assertion.
- Cancel and buy-again belong to the buyer, so the test uses the shopper's own unpaid order.
- The cart is emptied through the API first. That way the reordered line can only have come from reorder.
- The cancel confirmation is the app's own dialog, not a browser one, because Cypress only auto-accepts browser dialogs.
- `productTitle` is assigned inside a `.then()` and is read later in `cy.then(...)`. Cypress queues commands, so a direct read would see the initial empty string.
