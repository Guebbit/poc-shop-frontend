---
source: tests/e2e/specs/journeys/op10b-the-flags-through-the-form.cy.ts
source_sha256: f477560d0fdbe248ecd3b62188a2759970c2ed03e0a55e8a476bf871651e24f7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:10:31.872806+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op10b-the-flags-through-the-form.cy.ts

## Purpose
A Cypress end-to-end journey (OP10b) checking that product flags survive the product form. An editor creates one product that doesn't require shipping and one with no right of withdrawal, then confirms that the API and the edit form both show the flags. A third product is taken off sale through the edit form, and the spec checks how that shows up in the staff list and for a guest. The checkout side of these flags belongs to a separate journey (CU10).

## Key elements
- `FlagsLike` — the slice of a product the spec reads: `id`, `requiresShipping`, `noWithdrawal`, `purchasable`.
- `unique()` — returns a timestamp plus a random suffix, so titles don't collide when specs share a backend.
- `createWithFlag(title, flag)` — visits `/en/products/create`, fills the English title, sets the price to `12.00`, and clicks the `requires-shipping` or `no-withdrawal` switch. It then uploads `tests/e2e/fixtures/sample-image.png`, submits the form, and yields the new product id parsed from the URL path.
- The `describe` block has one `it`, split into `cy.step` stages:
  1. **Digital product.** Created with `requires-shipping` flipped. The API shows `requiresShipping=false` and `noWithdrawal=false`. The edit form shows the weight field and both switches unchecked.
  2. **No-withdrawal product.** The API shows `noWithdrawal=true` and `requiresShipping=true`. The edit form shows the `no-withdrawal` switch checked.
  3. **Off-sale product.** Made with `cy.createProduct`, then `purchasable` is unchecked in the edit form and the form is submitted. The spec expects "Product updated successfully" and the API reporting `purchasable=false`.
  4. **Staff list.** `/en/products` is filtered with `filter-purchasable` set to "Off sale" and the title typed into `filter-text`. Exactly one `row-view` should remain.
  5. **Guest view.** After `cy.logout()`, the product page shows `product-purchasable` and a stock stat reading "Not available right now". There is no `add-to-cart` element.

## Relationships
This file has no graph neighbors and no tracked dependencies on other source files. It is a standalone spec that is run by Cypress.

## Notes
- The file header declares `// requires-module: account, products`.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again to reset backend state.
- Switch inputs are clicked or unchecked with `{ force: true }`, and the file input is set with `selectFile(..., { force: true })`.
- The guest check asserts the stock stat before asserting that `add-to-cart` is absent. That order shows the product data has loaded, so the absence isn't just a page still rendering.
- The edit-form steps wait for the weight field or a non-empty price field before interacting.
