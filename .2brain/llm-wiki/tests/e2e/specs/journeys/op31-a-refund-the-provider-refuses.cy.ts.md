---
source: tests/e2e/specs/journeys/op31-a-refund-the-provider-refuses.cy.ts
generated_at: 2026-12-14T14:15:22.015582+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op31-a-refund-the-provider-refuses.cy.ts

## Purpose
Cypress end-to-end journey "OP31 · A refund the provider refuses". It walks a moderator through refunding a paid order while the (fake) card network refuses. It verifies that the failure is visible, that the refund sits in Needs attention after an hour, and that it completes once the provider relents. It is demo-only: the refusal is a lever on the fake payment provider, and the hour is a clock jump.

## Key elements
- `// requires-module: account, orders, payments` — header declaring the modules this spec depends on.
- `TimelineRowLike` — minimal interface (`type: string`) for a timeline row.
- `timelineTypes(role, orderId)` — calls `GET /orders/{orderId}/timeline` via `cy.apiAs` as `moderator` or `user` and returns the row `type` values.
- `describe` block with `beforeEach`: `cy.skipUnlessDemo()`, visit `/en`, `cy.restore()`, visit `/en` again.
- Single test, which takes the order from `cy.subjectId('order.paid')` and runs these steps:
  1. Calls `failRefundsOf(orderId, 'insufficient_funds')`, logs in as moderator, searches payments by order id, opens the payment drawer, and clicks refund and confirm. It asserts that `drawer-failure-reason` exists and `drawer-refund-error` does not, so the drawer stays open on the refusal.
  2. Opens the Refunds tab, filters by status Failed and the order id, and expects exactly one `refund-failure-reason`.
  3. Asserts that the moderator timeline includes `refund_failed` and the buyer's (`user`) timeline does not.
  4. Calls `cy.travel(61 * 60_000)` and opens `/en/sales/payments?tab=attention`. It expects the order's attention row to read "Waiting for the provider's answer" and to show a failure reason.
  5. Calls `failRefundsOf(orderId, null)` and `cy.runJob('sweep-payment-effects')`, then reloads. It expects the attention row to be gone and the payment status to read "Refunded". It then waits for a `payments.refund-issued` email to the buyer's address.

## Relationships
- `src/modules/payments/tests/e2e/harness.ts` — supplies `failRefundsOf`, which turns the fake provider's refusal on (with a reason) or off (`null`) for an order.
- `scripts/e2e/mail-filters.ts` — supplies `byTemplate`, which builds the filter for the `payments.refund-issued` mail that the buyer is expected to receive.

## Notes
- The spec skips itself unless running in demo mode (`cy.skipUnlessDemo()`).
- Besides the two imports, the test relies on custom Cypress commands defined elsewhere (`apiAs`, `loginAs`, `restore`, `travel`, `runJob`, `subjectId`, `step`, `pickOption`, `accountOf`, `emailTo`, `skipUnlessDemo`). Their definitions are not shown in this file.
- The test selects elements by `data-test` attributes throughout.
- The staff-versus-buyer timeline check is the visibility rule under test: `refund_failed` must appear only in the staff view.
