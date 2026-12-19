---
source: tests/e2e/specs/journeys/op24-ship-in-two-goes.cy.ts
generated_at: 2026-12-19T12:06:51.680262+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op24-ship-in-two-goes.cy.ts

## Purpose
Cypress end-to-end journey "OP24 · Ship an order in two goes". It starts from a seeded order with three units, one of which has already shipped. The admin ships the remainder as a second shipment, then marks each shipment delivered separately. The test checks that the order becomes `shipped` only after the last unit leaves and `delivered` only after the last shipment arrives. It also checks that the customer's withdrawal deadline appears only at that point. The file declares `requires-module: account, delivery, orders`.

## Key elements
- `TRACKING_CODE` (`'TRK-E2E-OP24'`): the tracking code typed for the second shipment.
- `OrderLike`: interface for the part of an order the test reads (`status`, `fulfillmentStatus`, optional `withdrawUntil`).
- `customerSees(orderId, status, fulfillmentStatus)`: calls `GET /orders/:id` as the `user` through `cy.apiAs` and asserts both status words.
- The single `it` block runs on the seeded subject `order.partiallyFulfilled` and goes through these steps:
  1. As admin, confirms one fulfillment group ("Partly shipped") with one shipment row. The customer sees `processing` / `partially_fulfilled`.
  2. Calls `shipTheOpenGroup(TRACKING_CODE)`. This gives two shipment rows, no `open-ship` button and status "Fulfilled". The customer sees `shipped` / `shipped`.
  3. Waits for a mail to the user that mentions the tracking code.
  4. Marks the first shipment delivered. The order stays `shipped` / `shipped`, and a `delivery.shipment-delivered` mail arrives that does not contain "You may withdraw".
  5. Marks the second shipment delivered. The order becomes `delivered` / `fulfilled`, a delivered mail mentions "You may withdraw from the purchase until", and `withdrawUntil` is a string.
  6. Logs in as the customer and checks the shipment count (2), the tracking code, no `mark-delivered` or `open-ship` controls, two `shipment_shipped` and two `shipment_delivered` timeline entries, and no staff-only timeline entries.

## Relationships
- `scripts/e2e/mail-filters.ts`: provides `byTemplate`, which matches the `delivery.shipment-delivered` mail.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, which checks mail content for the tracking code and the withdrawal text.
- `tests/support/e2e/steps.ts`: provides `shipTheOpenGroup`, the shared step that ships the open group with a tracking code.

## Notes
- The UI buttons come from the record's own actions, so the test reads order state from the API between steps. The screen follows the server and never counts parcels itself.
- `beforeEach` visits `/en`, calls `cy.restore()` and visits `/en` again to reset to seeded data.
- To tell the first delivery mail from the last, the test filters on the presence or absence of the withdrawal sentence.
