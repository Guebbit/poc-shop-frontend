---
source: tests/e2e/specs/journeys/at5-orders-filters.cy.ts
source_sha256: 8fe09696de288dba3947467f5995c32c82ccebabadb8bd7c77e90991ad873775
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:51:05.410237+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at5-orders-filters.cy.ts

## Purpose
Cypress journey test "AT5 · Orders list filters" for the staff orders list at `/en/sales/orders`. It checks that each filter narrows the list to rows that really match, and that "reset" restores the full list. The file declares `requires-module: account, orders`.

## Key elements
- **`narrowedTo(apply, included, excluded)`**: local helper. It applies a filter, submits the search, then asserts the listed IDs include every `included` order and exclude every `excluded` one. It calls `resetSearch()` at the end.
- **First `it` (status, id, email, awaiting transfer, deleted)**:
  - Seeds come from `order.paid`, `order.awaitingTransfer` and `order.softDeleted`. It first captures the full unfiltered ID list as `all`.
  - Status: filters by "Paid" and checks every row's text contains "Paid".
  - ID: the filter yields exactly `[paidId]`.
  - Email: uses the email of `order.otherPending`. The list must include that order and exclude the paid one.
  - Awaiting transfer: ticks the checkbox. The list must include the transfer order and exclude the paid one.
  - Deleted: runs "Deleted only", "Include deleted" and "Not deleted", combined with the ID filter. It checks `row-deleted` markers and that reset restores `all`.
- **Second `it` (payment, fulfillment and return status, created and paid windows, product)**:
  - Payment status "Refunded" is checked against `payment.refunded`.
  - Fulfillment "Partly shipped" and "On hold" are checked against `order.partiallyFulfilled` and `order.onHold`.
  - Return status "Requested": the `return.requested` subject is a return, so the test fetches `/returns/{id}` through the API to get its `orderId`.
  - Created window: fetches `order.deliveredLongAgo` through the API and uses its `createdAt` ±1 day.
  - Paid window: a future window (+2 to +3 days from now) must list no rows. A window around the old order's `paidAt` (falling back to `createdAt`) must list at least one row.
  - Product: starts from `order.deliveredTwoLines`, takes the product ID of its second item (`items[1]`), and types it into `filter-product-id`. The rest of this step is not shown in the excerpt.

## Relationships
- Imports `dayShifted`, `listedIds`, `resetSearch` and `submitSearch` from `tests/support/e2e/steps.ts`:
  - `submitSearch` and `resetSearch` drive the list's search and reset.
  - `listedIds` reads the IDs of the rows currently listed.
  - `dayShifted` shifts a date by N days for the window filters.

## Notes
- The file also uses Cypress custom commands (`cy.restore`, `cy.loginAs`, `cy.trackNetwork`, `cy.settleNetwork`, `cy.subjectId`, `cy.subjectOrder`, `cy.pickOption`, `cy.step`, `cy.apiAs`). They are not imported here, so their definitions live elsewhere.
- `beforeEach` visits `/en`, restores seeded data, logs in as `admin`, then opens the orders list and waits for the network to settle.
- Each filter is cleared with `resetSearch()` before the next one starts. The awaiting-transfer checkbox is also unchecked explicitly.
- Status and deleted are asserted from the rendered rows. The other filters are asserted against seeded subject IDs, using presence and absence.
- A code comment in the deleted step says the soft-deleted order is not on the first page. The test therefore narrows by ID before testing "Include deleted" and "Not deleted".
- Selectors use `data-test` attributes, such as `filter-*`, `list-row` and `row-deleted`.
