---
source: tests/e2e/specs/journeys/op24-ship-in-two-goes.cy.ts
generated_at: 2026-12-14T14:13:57.718918+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op24-ship-in-two-goes.cy.ts

## Purpose
A Cypress end-to-end journey (OP24) covering an order shipped in two shipments. It starts from a seeded order with three units, one of which has already shipped. The admin ships the remainder and then marks each shipment delivered separately. The test checks that the order becomes `shipped` only after the last unit leaves, and `delivered` only after the last shipment arrives. The customer's withdrawal deadline appears only at that point. The file header marks it as requiring the modules `account`, `delivery` and `orders`.

## Key elements
- `TRACKING_CODE` (`'TRK-E2E-OP24'`): the tracking code typed for the second shipment.
- `OrderLike`: the slice of an order the test reads (`status`, `fulfillmentStatus`, optional `withdrawUntil`).
- `customerSees(orderId, status, fulfillmentStatus)`: reads `GET /orders/:id` as the `user` and asserts both status words. The test uses it to read the order's state from the API between steps, since the UI follows the server and never counts parcels itself.
- The `describe` block has a `beforeEach` that visits `/en`, restores the seeded state, and visits `/en` again. It contains one `it` that runs the whole story in `cy.step(...)` sections:
  1. As admin, open the seeded partially fulfilled order. Expect one fulfillment card, status "Partly shipped", one shipment row, and the API at `processing` / `partially_fulfilled`.
  2. Call `shipTheOpenGroup(TRACKING_CODE)`. Expect two shipment rows, no `open-ship` button, "Fulfilled", and the API at `shipped` / `shipped`. The "shipped" mail to the customer must mention the tracking code.
  3. Click the first `mark-delivered` button. The order stays `shipped`. A `delivery.shipment-delivered` mail arrives that does not mention "You may withdraw".
  4. Click the second `mark-delivered` button. The order becomes `delivered` / `fulfilled`. A delivered mail arrives containing "You may withdraw from the purchase until", and `withdrawUntil` is now a string.
  5. Log out and log in as the customer. The page shows a shipment count of 2, two shipment rows, the tracking code, no action buttons, two `shipment_shipped` and two `shipment_delivered` timeline entries, and no staff-only timeline entries.

## Relationships
- `scripts/e2e/mail-filters.ts`: provides `byTemplate`, used to match the `delivery.shipment-delivered` mail.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, used to check mail bodies for the tracking code and the withdrawal wording.
- `tests/support/e2e/steps.ts`: provides `shipTheOpenGroup`, the step that ships the open group with a tracking code.

## Notes
- Buttons come from the record's own actions, so the test reads order state from the API rather than inferring it from the UI.
- The mail assertions tell the two delivery mails apart only by whether the withdrawal sentence is present.
- The test relies on custom Cypress commands (such as `cy.step`, `cy.loginAs` and `cy.emailTo`) that are not defined in this file.
