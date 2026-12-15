---
source: tests/e2e/specs/journeys/op43-a-proof-of-sending-opens-the-refund.cy.ts
source_sha256: c69d9553c54d5279d6ef53f4e3fb5427d03243222ed0610539b2fba7e2e1e9a1
context_sha256: 92386d3b5f6f6316acdd173bf748af564e4f8fa71db0cb3b4039b9596ec86ab6
generated_at: 2026-12-14T14:17:45.140618+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op43-a-proof-of-sending-opens-the-refund.cy.ts

## Purpose
A Cypress end-to-end journey (OP43) for the EU withdrawal flow. After a customer withdraws from a delivered order and the return is approved, warehouse staff record the buyer's proof of sending (date, carrier, reference). On a withdrawal this opens the refund before the goods arrive (Directive 2011/83/EU Art. 13(3)). The story covers a card-network refusal that parks the refund in "Needs attention" until the provider relents and the sweep job sends it. It is demo-only and requires the modules `account, orders, payments, returns`.

## Key elements
- `PaymentLike` / `ReturnLike`: minimal interfaces for the API fields the test reads (`amountRefunded`, return `status`, `refundAmount`, `proofCarrier`, `proofReference`, `actions.cancel` / `actions.recordProof`).
- `PROOF`: fixed carrier (`Poste Italiane`) and reference (`RR123456789IT`) typed in by staff.
- `sentOn()`: returns a `YYYY-MM-DD` date two days in the past, so the receipt date is never in the future.
- Single `it`, which walks through these steps:
  1. The customer withdraws from `order.withdrawal-open` while refunds are set to fail with `insufficient_funds`.
  2. The warehouse sees the proof form, with a button labeled "Record proof and refund".
  3. An empty submit shows "This field is required". A valid submit shows the recorded proof, with no second form and no cancel form. The API reports status `approved`, `actions.recordProof` false and `actions.cancel` false.
  4. A second `POST /returns/:id/proof-of-sending` returns 409 `RETURN_PROOF_ALREADY_RECORDED`.
  5. After the clock moves forward 61 minutes, the moderator sees the refund in the attention tab with the rule "Legal refund deadline (withdrawal)".
  6. The failure is cleared and the `sweep-payment-effects` job runs. The attention row disappears, and the payment's `amountRefunded` equals the return's quoted `refundAmount` with no deduction.

## Relationships
- `tests/support/e2e/harness.ts`: supplies `loginDevice`, used to get a warehouse device for the direct API call that expects the 409.
- `src/modules/payments/tests/e2e/harness.ts`: supplies `failRefundsOf(orderId, reason | null)`, the lever on the fake payment provider that makes refunds fail or succeed again.
- `tests/support/e2e/steps.ts`: supplies `refusedWith` (asserts the HTTP status and error code), `eventually` (polls until a condition holds) and `paymentOfOrder` (fetches an order's payment).
- Also uses custom Cypress commands defined elsewhere: `skipUnlessDemo`, `restore`, `subjectId`, `step`, `loginAs`, `switchUser`, `apiAs`, `travel` and `runJob`.

## Notes
- The test depends on demo-only levers (the fake provider's refusal and the clock jump via `cy.travel`), so it is skipped outside demo mode.
- The test restores state in `beforeEach` (`cy.restore()` between two visits to `/en`).
- Users switch between the customer (`user`), `warehouse` and `moderator` within the single test.
