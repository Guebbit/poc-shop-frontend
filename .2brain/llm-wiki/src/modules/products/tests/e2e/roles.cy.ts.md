---
source: src/modules/products/tests/e2e/roles.cy.ts
source_sha256: 9e6ce6f92064c7ed46fcdea6896fff97c35b8f70452cb03a588b8e17b48155a8
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T12:24:04.547469+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/roles.cy.ts

## Purpose
Cypress e2e spec that checks who may open the product pages and see their buttons. For each persona, the browser's behavior must match what that persona's own permission rules say. It sits inside the products module so that deleting the module also deletes its sweep. This file is only the case list. The logic lives in the shared helper.

## Key elements
- `sweepRoles('products', [...])` is the only call. It is imported from `tests/support/e2e/role-sweep` and is given a module name and an array of page cases.
- Each case has these fields:
  - `name`: a label for the page.
  - `route`: a path string, or a function that returns a Cypress chain resolving to a path.
  - `can`: an `[action, subject]` permission pair that gates the page.
  - `pageRoot`: a selector for the element that shows the page rendered.
  - `buttons` (optional): a list of `{ selector, can }` entries for controls with their own permission.
- The four cases:
  - **product list** (`/en/products`, `read Product`, `#products-list-page`). Its buttons are `create-product`, which needs `create Product`, and `row-edit`, which needs `update Product`.
  - **product create** (`/en/products/create`, `create Product`, `#product-create-page`). Its button is `product-on-hand-field`, which needs `create StockMovement`.
  - **product page** (`/en/products/:id`, `read Product`, root `h1`). Its button is `go-to-edit`, which needs `update Product`.
  - **product edit** (`/en/products/:id/edit`, `update Product`, `#product-edit-page`). It has no buttons.

## Relationships
- It depends on `tests/support/e2e/role-sweep.ts`, which provides `sweepRoles` and runs the persona walk. This file supplies the case list that `sweepRoles` consumes.

## Notes
- The on-hand (opening count) field is gated by `create:StockMovement` on top of `create:Product`. A source comment calls it "the stock room's door".
- The product page uses the generic `h1` as its `pageRoot`. The other pages use ids.
- Routes are hardcoded to the `/en/` locale.
- The product page and edit routes are built from an id looked up for the subject `product.rich`.
