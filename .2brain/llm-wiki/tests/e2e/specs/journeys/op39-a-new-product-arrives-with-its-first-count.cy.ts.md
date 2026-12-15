---
source: tests/e2e/specs/journeys/op39-a-new-product-arrives-with-its-first-count.cy.ts
source_sha256: 3b9c90adf9bbf805e741fae1d7d2dd724bb83cd46f0a371128eb999baf4c7c5d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:16:51.576856+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op39-a-new-product-arrives-with-its-first-count.cy.ts

## Purpose
A Cypress end-to-end journey spec (OP39) that checks a newly created product with an opening quantity of seven ends up with the right stock. It creates the product through the admin form, then verifies the inventory board and the movements ledger. It asserts only what holds however the create and receive calls are made internally: the on-screen field and the resulting stock.

## Key elements
- **Header comment `// requires-module: account, inventory, products`**: declares the app modules this spec depends on.
- **`unique()`**: returns a per-run string (timestamp plus random number) so specs sharing a backend don't collide on product titles.
- **`beforeEach`**: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Test `creates the product and receives seven units`**, in three `cy.step` phases:
  1. As `admin` (`cy.loginAs`), fills `/en/products/create`: English title (`OP39 lamp <unique>`), price `9.90`, on-hand `7`, and a file upload from `tests/e2e/fixtures/sample-image.png` (`force: true`). It submits the form and expects the URL to include `/products/` but not `/create`.
  2. On `/en/inventory`, finds the `[data-test=level-row]` containing the title and asserts that cells 1–3 (on hand, reserved, available) equal `[7, 0, 7]`.
  3. Filters the movements ledger by product title (`movements-filter-product`, picking the matching `listbox` option) and asserts exactly one `[data-test=movement-reason]` with text `Received`.

## Relationships
None in the dependency graph. The spec is self-contained: it has no graph neighbors and imports nothing.

## Notes
- The spec uses the custom Cypress commands `cy.restore`, `cy.loginAs` and `cy.step`, and an image fixture. None of them are defined in this file.
- Selectors use `data-test` attributes, plus `#translation-panel-en` for the title field.
- The product filter input is selected with `input:not([type=hidden])`.
- The stock assertion reads cell text with `Number(...)`, so the expected columns are positional (index 1 to 3).
