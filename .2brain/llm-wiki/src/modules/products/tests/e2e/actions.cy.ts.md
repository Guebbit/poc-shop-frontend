---
source: src/modules/products/tests/e2e/actions.cy.ts
source_sha256: 15aedf5f0b76fba422b67c437000a6a485815048fa41897fb94161f02079e2c6
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T12:22:25.966785+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/actions.cy.ts

## Purpose
Declares the products module's failure scenarios for Cypress e2e tests. Each scenario is passed to the shared `actionTable` runner, which submits the action with its request answered by a server fault. Each scenario must show the error alert, keep what was typed, and work again once the stub is removed.

## Key elements
- `actionTable('products', [...])`: the only call. It registers four rows for the `products` module, all run as the `editor` persona.
- **Create row** (`kind: 'form'`): opens `/en/products/create`. `prepare` types a title into the English translation panel and sets the price to `19.99`. `trigger` submits the first form. It intercepts `POST **/products` (operation `/products`) and expects the alert `product-create-submit-error` with message "The create failed".
- **Edit row** (`kind: 'form'`): the route is resolved asynchronously through `cy.subjectId('product.inStock')` to `/en/products/<id>/edit`. `prepare` waits for the price field to be non-empty, then sets it to `41.50`. It intercepts `PATCH **/products/*` (operation `/products/{id}`) and expects the alert `product-edit-submit-error` with message "The save failed".
- **Delete row** (`kind: 'row'`): opens `/en/products`. `trigger` clicks the first `row-delete` and confirms in the app dialog. It intercepts `DELETE **/products/*` and expects the alert `products-list-row-action-error` with message "The delete failed". `listed: '[data-test=list-row]'` is the selector for the rows that must stay listed.
- **Slow read row** (`kind: 'slow'`): opens the edit route of the in-stock product and intercepts `GET **/products/*`. It uses `field: 'product-price-field'` and `typed: '41.50'`. The form should stay closed until the read lands, and a refetch should keep the typed value. It has no `prepare`, `trigger`, `alert` or `message`.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner consumes the row fields: `name`, `persona`, `route`, `prepare`, `trigger`, `intercept`, `kind`, `alert`, `message`, `listed`, `field` and `typed`. It supplies the fault-stubbing and retry behavior. This file only supplies the data.

## Notes
- `route` can be a string or a function returning a Cypress chain that yields the path.
- Selectors use `data-test` attributes, for example `product-price-field`, `translation-title-field` and `app-dialog-confirm`.
- The `operation` values (`/products`, `/products/{id}`) use API path templates, while `url` holds the glob used for the intercept.
