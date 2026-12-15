---
source: src/modules/stock-alerts/tests/e2e/actions.cy.ts
source_sha256: 5b0765b639bcd8d10218d852b4559def3f83c007c4fb792905d0fb97be31b6ac
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T12:57:11.193282+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/tests/e2e/actions.cy.ts

## Purpose
Cypress end-to-end spec for the back-in-stock requests (stock alerts) module. It covers the failure and empty-list cases, using the shared `actionTable` runner. It checks two things. When asking to be told, or withdrawing a request, gets a server fault, the control stays where it was, the alert shows, and a retry works. When the list is empty, its copy shows.

## Key elements
- `soldOutProduct()`: helper that uses `cy.apiAs('editor', 'POST', '/products', …)` to create a product with price `19.90` and a timestamped "Sold out …" title. It yields the new product's id as a string. Asking to be told is allowed for this product because nobody has it in stock.
- `actionTable('stock-alerts', [...])`: registers three table-driven cases, all run as persona `user`:
  1. **Failed request to be told**: visits `/en/products/{id}` for a fresh sold-out product and clicks `[data-test=notify-me]`. It intercepts `POST **/stock-alerts` (operation `/stock-alerts`). It is a `row` case, expects the `notify-me-error` alert, and expects `[data-test=notify-me]` to still be listed.
  2. **Failed withdrawal**: first creates a sold-out product and a stock alert for it through `apiAs('user', 'POST', '/stock-alerts', { productId })`. It then visits `/en/stock-alerts` and clicks the first `[data-test=stock-alert-cancel]`. It intercepts `DELETE **/stock-alerts/*` (operation `/stock-alerts/{productId}`). It is a `row` case, expects the `stock-alerts-error` alert, and expects `[data-test=stock-alert-row]` to stay listed.
  3. **Empty list**: visits `/en/stock-alerts` and intercepts `GET **/stock-alerts`. It is an `empty` case with body `{ items: [] }`, validated against the `ListStockAlertsResponse` Zod schema. It expects `[data-test=stock-alerts-empty]` to show and no `[data-test=stock-alert-row]` rows.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner takes the case definitions (`name`, `persona`, `route`, `trigger`, `intercept`, `kind`, `alert`, `listed`, `emptyBody`, `emptySchema`, `empty`) and does the actual test execution. This file only supplies data.

## Notes
- `route` can be a plain string or a function returning a chain that yields the path. The two failure cases use the function form so that setup data exists before navigation.
- The `operation` values on the intercepts are OpenAPI-style paths (e.g. `/stock-alerts/{productId}`), separate from the glob `url` patterns.
- The product title uses `Date.now()`, so each run creates a distinct product.
