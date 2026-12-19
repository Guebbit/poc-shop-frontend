---
source: tests/e2e/specs/journeys/op31-a-refund-the-provider-refuses.cy.ts
generated_at: 2026-12-19T12:07:20.372542+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op31-a-refund-the-provider-refuses.cy.ts

## Purpose
A Cypress end-to-end "journey" (OP31) covering a refund that the payment provider refuses. A moderator refunds a paid order from the payments drawer and the card network declines. The test checks that the failure is visible to staff only, that the refund shows up in Needs attention after an hour, and that it completes once the provider relents. The file declares `requires-module: account, orders, payments`, and the test is demo-only.

## Key elements
- `TimelineRowLike`: minimal interface (`type: string`) for the timeline rows this story reads.
- `timelineTypes(role, orderId)`: calls `GET /orders/{id}/timeline` via `cy.apiAs` as `moderator` or `user` and returns the list of row `type` values.
- `describe('OP31 · A refund the provider refuses')`: the suite. `beforeEach` calls `cy.skipUnlessDemo()`, visits `/en`, runs `cy.restore()`, then visits `/en` again.
- Single `it` test, which uses `cy.subjectId('order.paid')` and runs these steps:
  1. **Refusal.** `failRefundsOf(orderId, 'insufficient_funds')`. The moderator searches the payment by order ID, opens its drawer and clicks refund, then confirms. The drawer stays open and shows `drawer-failure-reason`, with no `drawer-refund-error`.
  2. **Refunds tab.** Filtered to status "Failed" and the order ID, it shows one `refund-failure-reason`.
  3. **Timelines.** The moderator's timeline includes `refund_failed`. The buyer's does not.
  4. **Needs attention.** After `cy.travel(61 * 60_000)`, the `?tab=attention` list shows the order under "Waiting for the provider's answer", with a failure reason.
  5. **Recovery.** `failRefundsOf(orderId, null)` and `cy.runJob('sweep-payment-effects')` run. After reloading, the attention row is gone, the payment status reads "Refunded", and the buyer's mailbox is checked for a `payments.refund-issued` email.

## Relationships
- `src/modules/payments/tests/e2e/harness.ts`: provides `failRefundsOf`, the lever that makes the fake payment provider refuse refunds with a reason, or accept them again when passed `null`.
- `scripts/e2e/mail-filters.ts`: provides `byTemplate`, which builds the mail filter used to match the `payments.refund-issued` template in the final email check.
- The test also relies on custom Cypress commands defined elsewhere: `skipUnlessDemo`, `restore`, `subjectId`, `step`, `loginAs`, `apiAs`, `pickOption`, `travel`, `runJob`, `accountOf` and `emailTo`.

## Notes
- The refusal is a fake-provider lever and the "hour later" is a clock jump, so the test only makes sense in demo mode.
- A refusal counts as an answer, not an error. The test asserts that the drawer stays open on the failed record and that the generic refund-error element does not appear.
- Visibility is asserted both ways: staff see `refund_failed` on the timeline and the buyer must not.
