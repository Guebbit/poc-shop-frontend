---
source: tests/e2e/specs/journeys/op20-staff-prove-its-still-them.cy.ts
source_sha256: 804c884a4c9ca30c83e169852b19fecc3ef73e285daf9be9b6901622804b4014
context_sha256: 8962b51e2f00a5513a690aa856a94325c399e1e75638f9b8eabc05b559409f7c
generated_at: 2026-12-14T14:12:59.609810+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op20-staff-prove-its-still-them.cy.ts

## Purpose
Cypress end-to-end journey "OP20 · Staff prove it's still them". It checks that irreversible actions (refund, forced order status, receiving a returned parcel, hard-deleting an account) ask for the password again once the sign-in is older than five minutes. It also checks that ordinary actions (start, ship, deliver) never ask. Time is advanced by moving the demo backend's clock, so the test is demo-only (`cy.skipUnlessDemo()`). The file header declares `requires-module: account, delivery, orders, payments, returns, users`.

## Key elements
- `PAST_CRITICAL_MS` (400 000 ms): each clock jump is past the 300 s re-auth window (`NODE_REAUTH_TIME_CRITICAL`) but inside the 600 s access-token life.
- `REASON`: the text typed into the override-reason field for the forced status.
- `OrderLike`, `PaymentLike`, `ReturnLike`: minimal types for the response fields the test reads (`status`, `amount`, `amountRefunded`).
- `answerDialog(password)`: types into `reauth-dialog-password` and clicks submit.
- `answerAs(role)`: fetches the role's real password via `cy.accountOf` and calls `answerDialog`.
- `wrongThenCancel()`: asserts the dialog is visible, submits a wrong password and checks an error message shows with the dialog still open. It then clicks cancel and asserts the dialog is gone.
- The single `it` runs these steps in order:
  1. The admin signs in and the clock moves forward.
  2. An ordinary "mark started" never prompts.
  3. A refund on a delivered order: cancel leaves `amountRefunded` at 0, and the right password refunds in full, once.
  4. A forced status override (shipped → delivered) is confirmed by the password.
  5. An ordinary ship and deliver never prompt.
  6. The warehouse receives an approved return, which ends `closed`.
  7. The moderator hard-deletes a user, who then returns 404.

## Relationships
- `tests/support/e2e/steps.ts`: provides `eventually` (polls until a condition holds, used because the replayed action lands just after the dialog closes), `shipTheOpenGroup` (the ordinary ship flow), and `paymentOfOrder` (reads an order's payment).
- `tests/support/e2e/harness.ts`: provides `loginDevice` and `requestAsDevice`, used to check directly via the API that the erased user is gone (404) as the moderator.

## Notes
- Besides the two imports, the file uses custom Cypress commands (such as `cy.restore`, `cy.step`, `cy.travel` and `cy.apiAs`) that it does not import or define.
- Each protected action is tested the same way: trigger it, send a wrong password, cancel, verify nothing changed, trigger it again, and enter the right password. Only then is the effect asserted, with `eventually`.
- The clock is moved again before the later steps (forced status, ordinary delivery, return, erasure) so each starts with a stale sign-in.
- The ordinary-delivery step reuses `order.paid`. A comment says an override can never leave `pending`, so the order is shipped and delivered the ordinary way.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
