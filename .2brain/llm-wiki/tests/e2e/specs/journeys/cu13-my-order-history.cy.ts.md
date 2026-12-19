---
source: tests/e2e/specs/journeys/cu13-my-order-history.cy.ts
generated_at: 2026-12-19T12:05:23.890307+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu13-my-order-history.cy.ts

## Purpose
Cypress end-to-end journey "CU13 · My order history". A logged-in customer opens their orders from the account menu, reads the list, filters by status, pages through it, and opens a delivered order to read its detail page, including the invoice opening in a new tab. The point is that the list belongs to the customer and identifies orders by order number, never by database id. Each claim is checked against the API for the same account. The file declares `// requires-module: delivery, orders, payments`, and nothing in it pays, so card budgets are untouched.

## Key elements
- `LARGEST_PAGE` (`'50'`): the page size that shows the most rows.
- `SMALLEST_PAGE` (`'10'`): the page size that pushes the history onto a second page.
- `ListedOrder`: the shape of an API-listed order that this journey reads (`id`, optional `orderNumber`, `status`).
- `rowIds()`: reads the order ids from each `list-row`'s `row-view` link, taking the last path segment of the `href`.
- A single `describe`/`it` flow. Its steps, labelled with `cy.step`, are:
  1. Log in as `user` and navigate via the account menu to `/en/orders`. Set the page size to 50 and submit.
  2. Compare the rendered rows with `GET /orders?pageSize=50`. The row count and ids must match, and each `row-order-number` cell must equal the API's `orderNumber`. The seeded subjects `order.softDeleted` and `order.otherPending` must not appear in the list.
  3. Choose the "Delivered" status filter. The rows must equal `GET /orders?status=delivered...`, and each row must contain "Delivered".
  4. Reset the search, set the page size to 10, and go to page 2. Every id shown must belong to the customer's own full list.
  5. Open `order.delivered`. Check the order number against the API. Check that payment status is "Paid", fulfillment status is "Delivered", and a payment method is present. Check that shipping is present and no shipping address is shown. Check that the shipment status is "Delivered".
  6. Stub the window-open call (`cy.stubWindowOpen`, aliased `@windowOpen`), click the invoice link, and assert it was called once with a `blob:` URL and `_blank` (40s timeout).

## Relationships
- Imports `resetSearch` from `tests/support/e2e/steps.ts` and uses it to clear the list's search and filters before the pagination step.
- The other Cypress commands it calls (`cy.restore`, `cy.loginAs`, `cy.navigateViaMenu`, `cy.pickOption`, `cy.apiAs`, `cy.subjectId`, `cy.settleNetwork`, `cy.stubWindowOpen`, `cy.step`) are not defined in this file, and none of them is a graph neighbor of it.

## Notes
- `beforeEach` visits `/en`, runs `cy.restore()` to reset state, then visits `/en` again.
- The seeded delivered order is a pickup, so the test expects no shipping address. The address read-out belongs to CU15.
- Selectors use `data-test` attributes throughout.
