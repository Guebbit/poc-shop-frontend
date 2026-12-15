---
source: tests/e2e/specs/journeys/op38-two-staff-edit-one-product.cy.ts
generated_at: 2026-12-14T14:16:41.608813+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op38-two-staff-edit-one-product.cy.ts

## Purpose
Cypress end-to-end journey "OP38 · Two staff edit one product". It verifies that a lost update does not happen when an editor saves a stale product edit form after an admin has changed the price. The server refuses the stale save, the UI offers the latest version, and the editor can then save on top of it. The file is tagged `// requires-module: products`.

## Key elements
- `ADMIN_PRICE` (`'123.45'`): the price the admin sets while the editor's form is open.
- `EDITOR_PRICE` (`'77.70'`): the price the editor tries to save.
- `publicPrice(id)`: helper that reads the product's price from `${apiUrl}/products/${id}` (via `cy.env(['apiUrl'])` and `cy.request`) and yields it. All assertions on prices use this instead of reading the form.
- `describe('OP38 · …')` with a `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again.
- One `it` that runs the whole story in steps:
  1. The editor logs in (`cy.loginAs('editor')`), opens `/en/products/{id}/edit`, and waits until the price field is populated.
  2. The admin PATCHes the price through `cy.apiAs('admin', …)`, and the test confirms it through the public API.
  3. The editor types a different price and submits. The test expects a 412 on the PATCH, a visible `product-edit-submit-error`, a `product-edit-reload-latest` control, and no success message. The API price must still be the admin's.
  4. Clicking reload-latest puts the admin's price in the form and removes the reload control.
  5. The editor re-enters their price and submits again. The test expects a 200, "Product updated successfully", and the API price now equal to `EDITOR_PRICE`.

## Relationships
This file has no graph neighbors and imports nothing. It uses Cypress custom commands (`cy.env`, `cy.restore`, `cy.subjectId`, `cy.loginAs`, `cy.apiAs`, `cy.step`) and the app's `data-test` selectors in the product edit form, but these are not defined here and are not tracked as dependencies.

## Notes
- The refusal depends on the edit form sending the version it was opened on (`If-Match`), and on the server answering 412 to a stale one. The test waits for the price field to be non-empty so the form is hydrated and carries its version before the admin's change.
- The same `@editorSave` intercept alias is registered once and reused for both the refused (412) and the successful (200) save.
- The subject product is resolved with `cy.subjectId('product.inStock')`.
- The form is submitted with `cy.get('form').first().submit()`, not by clicking a button.
