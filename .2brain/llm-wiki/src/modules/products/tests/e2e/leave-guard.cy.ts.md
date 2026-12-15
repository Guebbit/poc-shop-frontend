---
source: src/modules/products/tests/e2e/leave-guard.cy.ts
source_sha256: f1b0272b0655c487617837c482765235ff246a32389fcaeb43839dae1cb03d6c
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:22:54.009933+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/leave-guard.cy.ts

## Purpose
Cypress end-to-end spec for the leave guard on the staff product edit form. It checks that a half-typed price isn't discarded silently when the user clicks a menu link. A confirmation dialog appears first, Stay keeps the typed value, and Leave navigates away. A form that was just saved leaves without a prompt. The spec targets the `about` page link because `about` belongs to the shop module, which products depends on. The click is therefore an in-app router navigation in every build that ships products.

## Key elements
- `TYPED_PRICE` (`'41.50'`): the unsaved price value typed into the form.
- `clickAboutLink()`: clicks the first visible `nav a[href="/en/about"]` link in the app bar. This triggers a router navigation, not a page load.
- `beforeEach`: runs `cy.visit('/en')`, then `cy.restore()`, then `cy.visit('/en')` again.
- Test "Stay keeps the typed price, Leave navigates":
  - Logs in as `editor` and opens `/en/products/<id>/edit`. The id comes from `cy.subjectId('product.inStock')`.
  - Clears the price field and types `TYPED_PRICE`, then clicks the about link.
  - Expects `[data-test=app-dialog]` to be visible. Clicking `app-dialog-cancel` closes it, leaves the path unchanged, and keeps the typed value.
  - Clicks the link again and confirms with `app-dialog-confirm`. The path then becomes `/en/about`.
- Test "a form that was just saved leaves without asking":
  - Types the price and submits the form, with a `PATCH **/products/<id>` intercept aliased `save` that must return 200.
  - Clicking the about link then navigates to `/en/about`, and no dialog exists.

## Relationships
No graph neighbors. The spec is self-contained in the dependency graph and has no tracked links to other files.

## Notes
- The spec uses custom Cypress commands (`cy.restore`, `cy.subjectId`, `cy.loginAs`, `cy.step`) whose definitions are not in this file.
- Selectors use `data-test` attributes: `product-price-field`, `app-dialog`, `app-dialog-cancel`, `app-dialog-confirm`.
- Both tests wait for the price input to be non-empty before clearing it, so the form has loaded its data first.
- The route and link paths are hard-coded to the `/en` locale.
