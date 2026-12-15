---
source: tests/e2e/specs/journeys/op45-a-counter-sale-comes-back-in-part.cy.ts
source_sha256: 4a517b25e255f7c6219792e09a7b5772e30eb54bdcc03170131b29a66eb34271
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:18:12.038077+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op45-a-counter-sale-comes-back-in-part.cy.ts

## Purpose
A Cypress end-to-end journey (OP45) covering a partial return of a cash counter sale. A walk-in buys two units for cash. Staff later open a goodwill return (reason "Other") for one unit, and the warehouse receives it. Because the sale was cash, the refund cannot be sent back automatically, so it stays owed by hand. The journey checks that a to-do and a Needs-attention row appear. It then checks that nothing closes until the moderator hands over the cash and presses "Mark returned". The refund must equal exactly one unit, not the whole sale.

## Key elements
- `GOODWILL_REASON` (`'Other'`): the label chosen in the reason picker.
- `ReturnLike`, `PaymentLike`, `TaskListLike`: minimal local interfaces for the slice of each API response the test reads.
- `refundTasks()`: calls `cy.apiAs('admin', 'POST', '/tasks/search', { kind: 'manual_refund_owed' })` to fetch the "refund owed by hand" to-dos.
- The single `it` test, which runs these steps:
  1. Create a product with `onHand: 5`, log in as admin, and make a two-unit cash `counterSale`.
  2. Call `openStaffReturn` for quantity 1. The API shows the return as `approved`.
  3. As warehouse, click `return-receive`. The return becomes `received` (not closed), with one line and a `refundAmount` equal to one unit price in cents.
  4. Poll until exactly one non-resolved `manual_refund_owed` task exists. As admin, check the task list ("Refund owed by hand", status "New") and the payments `?tab=attention` row ("Money to hand back outside the system").
  5. As moderator, open the order edit page, click `button-mark-returned-*`, and confirm the dialog.
  6. Poll until the return is `closed` and the task is `resolved`. Check that the task list shows "Resolved" and the attention row is gone after reload.
  7. Check via `paymentOfOrder` that `refunds[0].settledByHand` is true, `displayStatus` is not `refund_pending`, and `amountRefunded` equals one unit.

## Relationships
Imports `counterSale`, `eventually`, `openStaffReturn` and `paymentOfOrder` from `tests/support/e2e/steps.ts`. These helpers do the sale creation, return opening, polling and payment lookup. The spec itself only drives the receive, task, attention and mark-returned UI.

## Notes
- The file header declares `requires-module: account, delivery, inventory, orders, payments, products, returns, shop-tasks, tasks`.
- The spec also relies on custom Cypress commands (`cy.restore`, `cy.createProduct`, `cy.loginAs`, `cy.switchUser`, `cy.apiAs`, `cy.step`), which are not defined in this file.
- The `beforeEach` hook visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Several backend checks use `eventually(...)` polling, because the task state updates asynchronously.
- The refund amount is compared in integer cents (`Math.round(Number(price) * 100)`) to avoid float errors.
- The test switches between admin, warehouse and moderator users within a single `it`.
