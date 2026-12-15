---
source: tests/e2e/specs/journeys/fr22-back-after-a-staff-write.cy.ts
source_sha256: 7ce2f7a0a9fa41dd2b7621b2abdd8b7a5383453303d0ddd99d8f265e0d3e8351
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:05:27.396448+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr22-back-after-a-staff-write.cy.ts

## Purpose
A Cypress end-to-end journey (FR22) verifying that after a warehouse staff member ships an order and presses the browser Back button, the orders list shows the fresh "Shipped" status instead of a stale cached "paid" state. It also checks that Forward and a page reload agree with the shipment. The file is tagged `// requires-module: delivery, orders`.

## Key elements
- `TRACKING_CODE` — constant `'FR22-TRACK-001'`, typed into the ship form and asserted on the order page.
- `beforeEach` — visits `/en`, calls `cy.restore()`, then visits `/en` again to start from a restored state.
- Single test, "the list, the order and a reload all agree the order shipped", which runs these steps:
  1. Resolves the order ID via `cy.subjectId('order.paidExpress')`, logs in as `warehouse`, and visits `/en/sales/orders`.
  2. Filters by ID, submits the search, and checks that only that order is listed and its fulfillment status isn't "Shipped". It then opens the order and checks the shipment panel exists.
  3. Clicks `mark-started`, opens the ship dialog, enters the tracking code, submits, and checks the tracking code shows.
  4. `cy.go('back')`: the path is `/en/sales/orders`, the same single row is listed, and its status contains "Shipped".
  5. `cy.go('forward')`: the tracking code shows and `open-ship` is absent.
  6. `cy.reload()`: the same assertions as in step 5.

## Relationships
- Imports `listedIds` and `submitSearch` from `tests/support/e2e/steps.ts`. They are used to submit the list filter and read the IDs of the listed rows.

## Notes
- Elements are selected via `data-test` attributes.
- Custom Cypress commands (`cy.restore`, `cy.subjectId`, `cy.step`, `cy.loginAs`) are used but not defined in this file.
- The page is read, not changed, by Back/Forward/reload. The assertions check status text such as "Shipped", not internal cache state.
