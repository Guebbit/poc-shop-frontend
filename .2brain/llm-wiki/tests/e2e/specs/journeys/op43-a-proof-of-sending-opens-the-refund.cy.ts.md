---
source: tests/e2e/specs/journeys/op43-a-proof-of-sending-opens-the-refund.cy.ts
source_sha256: b96cb09f0f234fde3ff56caa5b6a38b864fb245839344b87aede62c7825f10ff
context_sha256: 92386d3b5f6f6316acdd173bf748af564e4f8fa71db0cb3b4039b9596ec86ab6
generated_at: 2026-12-19T12:08:18.168960+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op43-a-proof-of-sending-opens-the-refund.cy.ts

## Purpose
A Cypress end-to-end journey (OP43) for the withdrawal flow. After a customer withdraws from a delivered order and the return is approved, warehouse staff record the buyer's proof of sending (date, carrier, reference). That opens the refund before the goods arrive (Directive 2011/83/EU Art. 13(3)). The story checks that the proof can be recorded only once and that staff can no longer cancel the return. It also checks that a card-network refusal parks the refund in Needs attention, with its legal deadline and rule, until the sweep sends it. It runs in demo mode only. It needs the modules account, orders, payments and returns.

## Key elements
- `PaymentLike` / `ReturnLike`: minimal types for the payment and return fields the test reads (`amountRefunded`, `status`, `refundAmount`, `proofCarrier`, `proofReference`, `actions.cancel`, `actions.recordProof`).
- `PROOF`: fixed carrier (`Poste Italiane`) and reference (`RR123456789IT`) typed into the form.
- `sentOn()`: returns the date two days ago as `YYYY-MM-DD`, so the receipt date is never in the future.
- The single `it` runs these steps, using the seeded subject `order.withdrawal-open`:
  1. Make the provider refuse refunds with `insufficient_funds`. The user withdraws via the order page and an order-return appears.
  2. The warehouse sees the proof form, and the button reads "Record proof and refund". An empty submit shows "This field is required". Then the real proof is submitted.
  3. The page shows the recorded proof, with no proof form and no cancel form. The API shows the return still `approved`, with `recordProof` and `cancel` both `false`.
  4. A second proof POST to `/returns/:id/proof-of-sending` returns 409 `RETURN_PROOF_ALREADY_RECORDED`.
  5. The clock moves forward 61 minutes. A moderator opens the payments "attention" tab, filtered to "Waiting for the provider's answer". The order's row shows the rule "Legal refund deadline (withdrawal)".
  6. The refusal is cleared and the `sweep-payment-effects` job runs. The attention row disappears, and the payment's `amountRefunded` equals the return's quoted `refundAmount` with no deduction.

## Relationships
- `src/modules/payments/tests/e2e/harness.ts`: provides `failRefundsOf(orderId, reason | null)`, the lever on the fake payment provider that sets or clears the refund refusal.
- `tests/support/e2e/harness.ts`: provides `loginDevice`, used to get a warehouse device for the raw API call that checks the 409.
- `tests/support/e2e/steps.ts`: provides `eventually`, `paymentOfOrder` and `refusedWith`. These poll the payment until it shows a refund and assert the 409 error response.
- It also relies on custom Cypress commands defined elsewhere: `skipUnlessDemo`, `restore`, `subjectId`, `step`, `loginAs`, `switchUser`, `apiAs`, `travel`, `pickOption`, `runJob`.

## Notes
- It is demo-only. The refusal is a fake-provider lever and the one-hour wait is a clock jump, not a real wait.
- `beforeEach` visits `/en`, restores the state, then visits `/en` again.
- Return and payment state is checked through the API as well as the UI, with `Number(...) * 100` rounding used to compare amounts.
