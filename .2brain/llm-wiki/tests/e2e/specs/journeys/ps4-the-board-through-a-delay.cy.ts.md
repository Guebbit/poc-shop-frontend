---
source: tests/e2e/specs/journeys/ps4-the-board-through-a-delay.cy.ts
source_sha256: fe409dcc70d5becd426bf18d06ca426cdd8bdffff6dd50684e4c918d249b20ca
context_sha256: 2005bfd44ba21b74d75809dd077d671c3a7762dc0964821f08822ce4a14ad40e
generated_at: 2026-12-14T14:20:14.932399+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ps4-the-board-through-a-delay.cy.ts

## Purpose
A Cypress end-to-end "journey" test (PS4) for the preorder board when a release date slips. A paid preorder is due in five days. The admin moves the release date ten days later from the board's link. The test checks that the board shows the slip, that the buyer is mailed, and that the sweep mails the buyer again once the new date passes. It also checks that a month of silence cancels nothing, because the shop tells and a person decides. It runs in demo mode only, because it relies on clock jumps and a job lever.

## Key elements
- `// requires-module:` header: declares the modules this spec needs (account, cart, delivery, inventory, orders, payments, products).
- `DAY_MS`: one day in milliseconds, used for `cy.travel` clock jumps.
- `describe('PS4 · …')` with a `beforeEach` that calls `cy.skipUnlessDemo()`, visits `/en`, calls `cy.restore()`, then visits `/en` again.
- A single `it` that runs the whole flow in four `cy.step` stages:
  1. **Admin moves the date.** On `/en/sales/preorders`, the admin clicks the row's `preorder-move-date` link and sets the release date to `releaseDateIn(15)`. They submit the form, confirm the dialog and see "Product updated successfully".
  2. **Board shows the slip.** On the `?tab=orders` view, the order row has `preorder-slipped`. The buyer receives a mail matching `byTemplate('delivery.fulfillment-delayed')`.
  3. **Past the new date.** After `cy.travel(16 * DAY_MS)` and `cy.runJob('sweep-preorders')`, the buyer receives a mail mentioning "Part of your order is late". The row has no `preorder-answer-by`. The Late filter lists the order and the Due-soon filter does not.
  4. **A month later.** After `cy.travel(31 * DAY_MS)` and another sweep, the row has no `preorder-cancel-reason`. `GET /orders/{id}` as admin returns a status that is not `canceled`.

## Relationships
- `scripts/e2e/mail-filters.ts`: provides `byTemplate`, which selects the delay mail by template id when checking the buyer's mailbox.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, which matches the "late" mail by its text.
- `tests/support/e2e/steps.ts`: provides the setup helpers `preorderOnSale` (creates a preorder product with a release offset and limit), `paidPreorderBy` (gives a paid order for that product) and `releaseDateIn` (formats a date N days ahead).

## Notes
- The spec also uses custom Cypress commands (`skipUnlessDemo`, `restore`, `loginAs`, `accountOf`, `emailTo`, `travel`, `runJob`, `apiAs`, `step`). They are not defined in this file.
- The product title includes `Date.now()` so the board row can be found by title.
- The filter checkboxes are toggled with `{ force: true }`.
- The final assertions are what encode the "nothing is auto-canceled" rule: there is no cancel-reason on the row and the order status is not `canceled`.
