---
source: src/modules/wishlist/tests/e2e/actions.cy.ts
source_sha256: 48a48f3ba455d9d0badc9520a568564b27c18c18644525781cb62054d9c73a6d
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T13:22:16.165148+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/tests/e2e/actions.cy.ts

## Purpose
Cypress end-to-end spec covering the wishlist's failure paths. It supplies two declarative scenarios to the shared `actionTable` runner. In each, a mutating request fails with a server fault, the UI shows an error alert and keeps its state, and a retry then succeeds.

## Key elements
- `actionTable('wishlist', [...])`: the only call. It registers the wishlist group with two scenario rows.
- **Row 1, failed removal**
  - Visits `/en/wishlist` as persona `user`.
  - The trigger clicks the first `[data-test=wishlist-remove]`.
  - It intercepts `DELETE **/wishlist/items/*` (operation `/wishlist/items/{productId}`).
  - It expects the alert `wishlist-line-action-error` with message "The removal failed".
  - The line must stay listed under `[data-test=wishlist-item]`.
- **Row 2, failed save from the product page**
  - `route` is a function that resolves `cy.subjectId('product.barebones')` to `/en/products/<id>`.
  - The trigger clicks `[data-test=wishlist-toggle]`.
  - It intercepts `POST **/wishlist/items` (operation `/wishlist/items`).
  - It expects the alert `wishlist-toggle-error` with message "The save failed".
  - The heart (`[data-test=wishlist-toggle]`) must remain.
- Both rows use `kind: 'row'`. The row fields are `name`, `persona`, `route`, `trigger`, `intercept` (`method`, `url`, `operation`), `kind`, `alert`, `message` and `listed`.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner takes these row definitions and drives the actual fail-then-retry flow. This file holds only data and triggers, not the assertion logic.

## Notes
- `route` can be a string or a function returning a Cypress chain, as the second row shows.
- `operation` appears to name the API operation path behind the intercepted request. The file doesn't show how the runner uses it.
- The `listed` selector is the same element as the trigger in row 2, since the toggle both starts the action and marks the retained state.
