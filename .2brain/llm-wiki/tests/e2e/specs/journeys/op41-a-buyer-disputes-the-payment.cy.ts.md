---
source: tests/e2e/specs/journeys/op41-a-buyer-disputes-the-payment.cy.ts
source_sha256: e791f70ef50041cd681c6bb587fca2212fd527aee2bab03518e0e244edbb4742
context_sha256: b0c4d426ec1793a66ab96c072ac4e9edc0fe287c7618e75698798d3d361f9afc
generated_at: 2026-12-19T12:08:09.395902+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op41-a-buyer-disputes-the-payment.cy.ts

## Purpose
A Cypress end-to-end journey (OP41) covering a buyer's chargeback on a card payment. It checks that a signed provider webhook surfaces the dispute to moderators with its evidence deadline and pauses refunds. It also checks that a later "won" webhook restores refunds and closes the dispute. It requires the `account`, `orders` and `payments` modules.

## Key elements
- `timelineTypes(role, orderId)`: calls `GET /orders/:id/timeline` through `cy.apiAs` as `moderator` or `user` and returns the row `type` strings.
- `report(payment, startedAt, minutes, status)`: builds a `PaymentWebhookDispute` for dispute `dp_op41`.
  - It is a `chargeback` with reason `product_not_received`.
  - It copies the payment's amount and currency.
  - `fundsWithdrawn` is true unless the status is `won`.
  - `evidenceDueBy` is 7 days after the start.
  - `observedAt` is `minutes` after the start.
- `TimelineRowLike` and `PaymentLike`: minimal local types for the fields the test reads.
- The single `it` runs this flow:
  1. It looks up the `order.paid` subject and reads the order's first payment as a moderator. It throws if there is no `providerRef`.
  2. It posts the `evt_op41_opened` webhook with status `needs_response` and expects HTTP 204.
  3. As moderator, it opens `/en/sales/payments?tab=attention` and filters by the dispute kind. It asserts the row's kind and the "left to send evidence" deadline, then opens the payment from the row.
  4. In the drawer it asserts the "Chargeback" banner and the refunds-paused marker, and that `drawer-refund` is absent.
  5. It asserts that the moderator timeline includes `dispute_opened` and the buyer's does not.
  6. It posts the `evt_op41_won` webhook (60 minutes later, status `won`) and reloads the attention list. The row is gone.
  7. It finds the payment again by order id on the payments page. It asserts the status "Decided in the shop", the refunds-paused marker gone, the refund button back, and `dispute_closed` in the moderator timeline.

## Relationships
- `src/modules/payments/tests/e2e/harness.ts`: supplies `postPaymentWebhook`, which sends the signed webhook, and the `PaymentWebhookDispute` type that `report` returns.
- `src/modules/payments/tests/node/payment-webhook.ts`: listed as a graph neighbor, but the spec doesn't import it or use it directly.

## Notes
- The header says the dispute is a real provider delivery signed with the backend's webhook secret (`E2E_PAYMENT_WEBHOOK_SECRET` live). It is not a test-only "lever". This applies to both profiles.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- `cy.step`, `cy.subjectId`, `cy.apiAs`, `cy.loginAs` and `cy.pickOption` are custom commands defined elsewhere.
