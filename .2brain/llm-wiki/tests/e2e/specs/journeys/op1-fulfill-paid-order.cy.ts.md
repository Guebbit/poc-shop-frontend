---
source: tests/e2e/specs/journeys/op1-fulfill-paid-order.cy.ts
generated_at: 2026-12-19T12:06:38.600331+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op1-fulfill-paid-order.cy.ts

## Purpose
A Cypress end-to-end journey (tagged `@smoke`) in which an admin moves the seeded paid express order from "paid" to "delivered" through the shipment panel only, with no status override. At every step it checks that each button appears only in the state that allows it. It also checks that the customer is mailed the tracking code and a delivery notice, and that the customer sees the parcel afterwards. The file declares `requires-module: account, delivery, inventory, orders, payments`.

## Key elements
- `TRACKING_CODE` (`'TRK-E2E-OP1'`): the code the admin types. It is fixed in the test so the mail can be searched for it.
- `OrderLike`: the slice of an order the test reads (`status`, `fulfillmentStatus`, optional `withdrawUntil`).
- `customerSees(orderId, status)`: reads `GET /orders/:id` as the `user` account and asserts the order status. It is called once per step.
- The `describe`/`it` block: `beforeEach` visits `/en`, restores the seeded state, then visits `/en` again. The single test looks up the `order.paidExpress` subject and runs these steps:
  1. As admin, only `mark-started` is present. `open-ship` and `mark-delivered` are absent. The status is `paid`.
  2. Clicking start swaps `mark-started` for `open-ship`. The status is `processing`.
  3. Opening the ship form, `ship-submit` is not disabled even with no code. The test types the tracking code and submits. `shipment-tracking` shows the code and `open-ship` disappears. The status is `shipped`.
  4. The customer's mail is searched for the tracking code.
  5. Clicking `mark-delivered` leaves no action buttons. The status is `delivered`.
  6. The test reads `withdrawUntil` from the order and throws if it is missing. It then waits for a `delivery.shipment-delivered` mail that mentions "has arrived" and the withdrawal-deadline line.
  7. After logging out and logging in as the user, the order page shows the tracking code and `shipment-status`, with no `mark-delivered` or `open-ship`.

## Relationships
- `scripts/e2e/mail-filters.ts`: provides `byTemplate`, which matches the `delivery.shipment-delivered` mail.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, which checks mail content for the tracking code, "has arrived" and the withdrawal line.
- `tests/support/e2e/steps.ts`: provides `withdrawUntilLine`, which turns the `withdrawUntil` value into the expected line of mail text.

## Notes
- The test asserts that buttons are absent as well as present, so it checks the state machine and not just the happy path.
- The step comment says express is tracked but the code may come later. The test checks that `ship-submit` is enabled before a code is typed, even though the file header says the panel keeps "ship" disabled until a code is typed. The two statements disagree.
- The test uses custom Cypress commands for login, restore, step logging, API calls and mail lookup. They are not defined in this file.
