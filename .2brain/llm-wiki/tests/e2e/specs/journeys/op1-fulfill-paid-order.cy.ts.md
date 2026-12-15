---
source: tests/e2e/specs/journeys/op1-fulfill-paid-order.cy.ts
generated_at: 2026-12-14T14:10:03.651522+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op1-fulfill-paid-order.cy.ts

## Purpose
A Cypress end-to-end journey ("OP1") that has an admin take the seeded paid express order from "paid" to "delivered" using only the shipment panel, with no status override. It checks that each button exists only in the state that allows it, and that the customer sees the order's progress and receives the expected emails. It declares `requires-module: account, delivery, inventory, orders, payments` and is tagged `@smoke`.

## Key elements
- `TRACKING_CODE` (`'TRK-E2E-OP1'`): the tracking code the admin types. It is fixed in the test so the mail can be searched for it.
- `OrderLike`: the slice of an order the story reads (`status`, `fulfillmentStatus`, optional `withdrawUntil`).
- `customerSees(orderId, status)`: calls `GET /orders/:id` as the `user` account (via `cy.apiAs`) and asserts the reported `status`. It is called once per step.
- The single `it` walks through these steps:
  1. The admin opens `order.paidExpress`. Only `mark-started` is present, and the API reports `paid`.
  2. Clicking `mark-started` makes `open-ship` appear, and the status becomes `processing`.
  3. Opening the ship form leaves `ship-submit` enabled even before a code is typed (the code may come later). The admin then types the tracking code and submits. `shipment-tracking` shows the code, `open-ship` disappears, and the status becomes `shipped`.
  4. The customer's mailbox receives a mail mentioning the tracking code.
  5. Clicking `mark-delivered` leaves no action buttons, and the status becomes `delivered`.
  6. The customer is mailed from template `delivery.shipment-delivered`, saying "has arrived" and giving the withdrawal deadline.
  7. After logging out and in as the customer, the order page shows the tracking code and `shipment-status`, with no `mark-delivered` or `open-ship` buttons.
- `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.

## Relationships
- `scripts/e2e/mail-filters.ts`: provides `byTemplate`, used to select the `delivery.shipment-delivered` mail.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, used to match mail content (the tracking code, "has arrived", and the withdrawal line).
- `tests/support/e2e/steps.ts`: provides `withdrawUntilLine`, which turns the order's `withdrawUntil` value into the text expected in the delivered mail.

## Notes
- Buttons are asserted by absence as well as presence at every step. The `[data-test=...]` selectors are the contract.
- The test throws an explicit error if the delivered order has no `withdrawUntil`.
- The test depends on the restored seed data, which must include the `order.paidExpress` subject, and on emails actually reaching the customer account's address.
- Custom Cypress commands (`cy.step`, `cy.subjectId`, `cy.loginAs`, `cy.logout`, `cy.apiAs`, `cy.accountOf`, `cy.emailTo`, `cy.restore`) are used here but not defined in this file.
