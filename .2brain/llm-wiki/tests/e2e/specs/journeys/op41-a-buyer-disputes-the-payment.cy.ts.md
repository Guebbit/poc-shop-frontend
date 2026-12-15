---
source: tests/e2e/specs/journeys/op41-a-buyer-disputes-the-payment.cy.ts
source_sha256: b9a04fe2f0825a8791f123d1dfb82d19141f1460b05057812674a60161257c09
context_sha256: b0c4d426ec1793a66ab96c072ac4e9edc0fe287c7618e75698798d3d361f9afc
generated_at: 2026-12-14T14:17:25.002552+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op41-a-buyer-disputes-the-payment.cy.ts

## Purpose
A Cypress end-to-end journey (OP41) for a buyer's bank chargeback. A signed provider webhook opens a dispute. The test checks that a moderator sees it in "Needs attention" with its evidence deadline, that refunds are paused while it is open, and that only staff see a "dispute opened" timeline row. A second webhook then reports the dispute as won, and the test checks that refunds come back and the dispute closes. The file declares `requires-module: account, orders, payments`.

## Key elements
- `TimelineRowLike` / `PaymentLike`: minimal local types for the timeline rows (`type`) and payment fields (`providerRef`, `amount`, `currency`) the story reads.
- `timelineTypes(role, orderId)`: calls `GET /orders/:id/timeline` through `cy.apiAs` as `moderator` or `user`. It returns the list of row types.
- `report(payment, startedAt, minutes, status)`: builds a `PaymentWebhookDispute` with these fixed values:
  - `disputeRef: 'dp_op41'`
  - `kind: 'chargeback'`
  - `reason: 'product_not_received'`
  - the payment's amount and currency
  - `evidenceDueBy` set 7 days after the start
  - `observedAt` set `minutes` after the start
  - `fundsWithdrawn` true unless the status is `won`
  - a fake dashboard URL
- The `describe` block's `beforeEach` visits `/en`, runs `cy.restore()`, then visits `/en` again.
- The single test runs these steps:
  1. Look up the `order.paid` subject and its first payment. It throws if the payment has no `providerRef`.
  2. Post an `evt_op41_opened` webhook (`needs_response`) and expect HTTP 204.
  3. Log in as moderator and open `/en/sales/payments?tab=attention`. Assert the row's kind and deadline text, then open the payment.
  4. In the drawer, assert the chargeback banner and the refunds-paused marker, and assert there is no refund button.
  5. Assert the timeline includes `dispute_opened` for the moderator and not for the user.
  6. Post an `evt_op41_won` webhook (`won`, 60 minutes later) and reload the attention tab. Assert the row is gone, then search the payment by order id.
  7. Assert the "Decided in the shop" status, no paused marker, the refund button present, and a `dispute_closed` timeline row.

## Relationships
- `src/modules/payments/tests/e2e/harness.ts`: provides `postPaymentWebhook` and the `PaymentWebhookDispute` type. The test uses them to deliver the signed dispute events and to shape the dispute payload.
- `src/modules/payments/tests/node/payment-webhook.ts`: not imported here. The header comment says the dispute is signed with the backend's webhook secret, so it is plausibly the node-side counterpart that handles that delivery. The file content does not confirm this.

## Notes
- The dispute is a real signed provider delivery, not a test lever. The live profile uses `E2E_PAYMENT_WEBHOOK_SECRET`. The header says this holds for both profiles.
- Custom commands used: `cy.restore`, `cy.subjectId`, `cy.apiAs`, `cy.loginAs` and `cy.step`.
- Assertions rely on `data-test` selectors and on English UI copy, for example "left to send evidence" and "Decided in the shop".
