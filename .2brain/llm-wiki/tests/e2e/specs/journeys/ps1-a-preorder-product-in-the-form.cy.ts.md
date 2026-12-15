---
source: tests/e2e/specs/journeys/ps1-a-preorder-product-in-the-form.cy.ts
source_sha256: 9a9d859603ec41e7a9c34e0b39ff9ed71ef7b5fff1e55ec26a45df826f68e95e
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:19:33.592035+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ps1-a-preorder-product-in-the-form.cy.ts

## Purpose
A Cypress end-to-end journey (PS1) covering the preorder lifecycle of a product, driven entirely through the UI. A future release date makes a product a preorder. Moving the date later keeps it a preorder, and clearing the date ends it. The file header says the spec was written against the live form but has not yet been run in a browser, so selectors may need adjusting on the first run.

## Key elements
- `// requires-module: account, products`: header marker declaring the modules the spec depends on.
- `unique()`: local helper that returns a per-run string (`Date.now()` plus a random number) so specs sharing a backend don't collide on product names.
- `describe('PS1 · An editor sells something before it exists')`: the suite. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Single test, "a future date makes a preorder, moving it keeps one, clearing it ends it". Using `cy.step` labels, it does the following:
  1. Logs in as `editor` and creates a product with a release date 60 days out.
  2. Checks that `[data-test=product-release-date]` exists on the product page.
  3. Opens `/en/products/:id/edit` and checks that `[data-test=product-release-date-field]` contains "This product is a preorder now".
  4. Clears the date input, types a date 120 days out, submits the form, and expects "Product updated successfully". It then reloads the edit page and checks the input holds the new value.
  5. Clears the date, submits, and expects the success message. It then checks that the product page no longer has `product-release-date` and that the edit hint no longer says it is a preorder.

## Relationships
- Imports `createProductThroughTheForm` and `releaseDateIn` from `tests/support/e2e/steps.ts`. The first creates the product through the UI and yields its id, which the test uses for the later URLs. The second produces a release date the given number of days ahead (60 and 120 here).

## Notes
- A `date` field is typed as a single `YYYY-MM-DD` string, so `releaseDateIn` results are typed straight into the input.
- The first form on the page (`cy.get('form').first().submit()`) is the one submitted.
- The date input is cleared and typed in separate `cy.get` calls.
- The spec also uses the custom Cypress commands `cy.restore`, `cy.loginAs` and `cy.step`, which are not defined in this file.
