---
source: tests/e2e/specs/journeys/op45-a-counter-sale-comes-back-in-part.cy.ts
source_sha256: 11df0eeeabf1632898dba892ee0bc76af50ea2623c8909894063b48e032b09cb
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-19T12:08:32.657335+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op45-a-counter-sale-comes-back-in-part.cy.ts

## Purpose
Cypress end-to-end journey "OP45": a walk-in buyer pays cash at the counter for two units of a product, and later one unit is returned as a goodwill return (reason "Other"). Because the sale was cash, the refund can't be sent back electronically. It stays owed by hand, surfaced as a to-do and a Needs-attention row, until a moderator hands over the cash and presses "Mark returned". The test checks that only the one returned unit is refunded, not the whole sale.

## Key elements
- `GOODWILL_REASON` – the label `'Other'` picked in the reason picker.
- `ReturnLike`, `PaymentLike`, `TaskListLike` – minimal local types for the API responses the test reads.
- `refundTasks()` – calls `POST /tasks/search` as admin, filtered to kind `manual_refund_owed`.
- Single `it` inside `describe('OP45 · …')`. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again. The test runs these steps:
  1. Create a product with `onHand: 5`, log in as admin, and make a cash counter sale of 2.
  2. Open a staff return for 1 unit. Assert its status is `approved`.
  3. As warehouse, receive the return in the UI. Assert status `received`, line quantity 1, and `refundAmount` equal to one unit's price in cents.
  4. Poll until exactly one non-resolved "Refund owed by hand" task exists. Check it on `/en/tasks` (status "New") and as a row in the Payments Needs-attention tab, filtered to "Money to hand back outside the system".
  5. As moderator, open the order edit page and click `button-mark-returned-*`, then confirm in the dialog.
  6. Poll until the return is `closed` and the task is `resolved`. Confirm the task shows "Resolved" in the UI and the attention row is gone.
  7. Assert the payment's first refund has `settledByHand === true`. Also assert `displayStatus` is not `refund_pending` and `amountRefunded` equals one unit.

## Relationships
All flow helpers come from `tests/support/e2e/steps.ts`:
- `counterSale` – creates the cash counter sale and yields the order id.
- `openStaffReturn` – opens the staff return and yields the return id.
- `eventually` – polls an API call until a predicate holds.
- `paymentOfOrder` – fetches the payment for an order as a given role.

## Notes
- The header comment `requires-module:` lists the app modules the story needs: account, delivery, inventory, orders, payments, products, returns, shop-tasks, tasks.
- The test switches between the admin, warehouse and moderator roles to match each step's permissions.
- The product title includes `Date.now()`, so each run uses unique data.
- Money is compared in integer cents (`Math.round(Number(x) * 100)`) to avoid float errors.
- The refund is expected to stay unsettled (return `received`, not `closed`) until the moderator marks it returned.
- The test also relies on custom Cypress commands (`cy.apiAs`, `cy.loginAs`, `cy.switchUser`, `cy.createProduct`, `cy.restore`, `cy.step`, `cy.pickOption`). They are not defined in this file.
