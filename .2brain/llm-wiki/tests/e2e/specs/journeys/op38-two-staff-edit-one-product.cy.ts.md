---
source: tests/e2e/specs/journeys/op38-two-staff-edit-one-product.cy.ts
source_sha256: fd1085458c4cdfe94328c3ef3d0d96b1527fac3c1f085a549f114236cabc08de
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:07:47.552447+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op38-two-staff-edit-one-product.cy.ts

## Purpose
A Cypress end-to-end journey (OP38) that checks a lost update can't happen when two staff edit the same product. An editor opens the edit form, an admin changes the price while it is open, and the editor's save of a different price is refused. The editor is told so and offered the latest version, then can save on top of it. The file's doc comment says the form carries the version it was opened on (`If-Match`) and the server answers 412 to a stale one. It is tagged `// requires-module: products`.

## Key elements
- `ADMIN_PRICE` (`'123.45'`): the price the admin sets while the editor's form is open.
- `EDITOR_PRICE` (`'77.70'`): the price the editor tries to save.
- `publicPrice(id)`: a helper that reads the product's price through `GET {apiUrl}/products/{id}` using `cy.env(['apiUrl'])` and `cy.request`. Every price assertion uses it, so prices are checked via the API and never via the form.
- `describe('OP38 · Two staff edit one product')`: its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again. It holds one test with these steps:
  1. The editor logs in and opens `/en/products/{id}/edit`. The test waits until the price input is non-empty, which shows the form has loaded the record.
  2. The admin PATCHes the price through `cy.apiAs`, and the test confirms the change via `publicPrice`.
  3. The editor types `EDITOR_PRICE` and submits. The test expects a 412 on the intercepted PATCH (`@editorSave`), a visible `product-edit-submit-error`, a `product-edit-reload-latest` control, and no "Product updated successfully" message. The public price must still equal `ADMIN_PRICE`.
  4. Clicking reload-latest puts `ADMIN_PRICE` in the form and removes the reload control.
  5. The editor resubmits `EDITOR_PRICE`. The test expects a 200, the success message, and a public price of `EDITOR_PRICE`.

## Relationships
The file has no graph neighbors and imports nothing, so it has no tracked interactions with other files.

## Notes
- The test relies on custom Cypress commands and `data-test` attributes that are not defined in this file. The commands are `cy.restore`, `cy.subjectId('product.inStock')`, `cy.loginAs`, `cy.apiAs`, `cy.step` and `cy.env`. The attributes are `product-price-field`, `product-edit-submit-error` and `product-edit-reload-latest`.
- The `@editorSave` intercept is registered once, before the first submit. The same alias is reused to wait on the second save.
- Saves are triggered with `cy.get('form').first().submit()`, not by clicking a button.
- The test fixes the order of the first save. It starts from a form that has already hydrated, so the version it sends is the one it was opened on.
