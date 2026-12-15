---
source: tests/e2e/specs/journeys/cu13-my-order-history.cy.ts
generated_at: 2026-12-14T13:55:03.065714+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu13-my-order-history.cy.ts

## Purpose
A Cypress end-to-end journey ("CU13 · My order history") for the customer-facing orders list and order detail page. The customer opens their orders from the account menu, filters by status, pages through the list, and opens a delivered order. Each claim is checked against the API for the same account. The story is that the list is the customer's own and that orders are identified by order number, never the database id. The journey does not pay, so card budgets are untouched. It requires the `delivery`, `orders` and `payments` modules (`// requires-module`).

## Key elements
- `LARGEST_PAGE` (`'50'`) and `SMALLEST_PAGE` (`'10'`): page-size options. The largest shows the most rows. The smallest makes the history spill onto a second page.
- `ListedOrder`: the subset of an API order the journey reads (`id`, optional `orderNumber`, `status`).
- `rowIds()`: reads the order ids from each `[data-test=list-row] [data-test=row-view]` link by taking the last segment of its `href`.
- A single `it` inside `describe('CU13 · My order history')`. `beforeEach` visits `/en`, restores state, then visits `/en` again. The `it` runs these steps:
  1. Log in as `user` and open `/en/orders` via the account menu. Set the page size to 50 and submit the form.
  2. Compare the rows to `GET /orders?pageSize=50`. The ids must match in order, and each `row-order-number` cell must equal `orderNumber`. The seeded `order.softDeleted` and `order.otherPending` must not be in the list. The customer must have more than 2 orders.
  3. Filter by "Delivered" and compare the rows to `GET /orders?status=delivered`. Every row must contain "Delivered".
  4. Call `resetSearch()`, set the page size to 10, and go to page 2. Check that the page has rows and that none of them are outside the customer's own order set.
  5. Open `order.delivered`. Check that the order number matches the API. Check the payment status ("Paid"), the fulfillment status ("Delivered"), the payment method, the shipping block and the shipment status ("Delivered"). The shipping address must not exist, because the seeded order is a pickup. The address read-out belongs to CU15.
  6. Stub the window-open call, click the invoice button, and assert the `windowOpen` stub was called once with a `blob:` URL and `_blank` (timeout 40 s).

## Relationships
- Imports `resetSearch` from `tests/support/e2e/steps.ts` and uses it to clear the list's search and filter state before the pagination step.
- The file also calls other Cypress commands that it does not define or import (for example `cy.step`, `cy.loginAs`, `cy.apiAs` and `cy.stubWindowOpen`). This page doesn't show where they come from.

## Notes
- Selectors use `data-test` attributes throughout.
- Each step compares the UI to the API response for the same account rather than to hard-coded values. The only literal UI text checked is the status labels ("Delivered", "Paid").
- The delivered order is a pickup, so the test asserts that `order-shipping-address` does not exist.
