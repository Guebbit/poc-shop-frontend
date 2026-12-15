---
source: tests/e2e/specs/journeys/op26-a-goodwill-refund-in-part.cy.ts
source_sha256: 14b0bcf3efb3405331b63af78cde6912da1b504d2eaa758a1b2fb68facb6392f
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:14:24.510033+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op26-a-goodwill-refund-in-part.cy.ts

## Purpose
A Cypress end-to-end journey (OP26) covering an admin issuing a partial "goodwill" refund from an order's edit page. It checks amount validation in the UI and on the server, that a double press produces a single refund, what the customer sees afterwards (partial refund, credit note, mail), and that refunding the remainder closes the payment so nothing more can be refunded. It uses the seeded `order.paid`, so no card budget is spent. The payments drawer and refunds tab are explicitly left to OP36.

## Key elements
- `GOODWILL`: the partial amount (`5`, in the payment's currency).
- `PaymentLike`: minimal payment shape the test reads: `amount`, `amountRefunded`, `displayStatus`, `refunds[]`.
- `describe('OP26 · A goodwill refund, in part')`: one `it` that walks through these steps:
  1. Typing `0` or `-3` shows "Enter a positive amount" and disables `button-refund-only`.
  2. `0.001` is rejected by the server ("not a valid amount in the payment's currency").
  3. `total + 1` is rejected ("more than is left to refund"). The payment's `amountRefunded` is still 0.
  4. A `dblclick` on `GOODWILL` yields exactly one refund, with status `partially_refunded`. The order status stays `paid`.
  5. The customer is mailed "Your refund has been issued" and holds one credit note.
  6. Clearing the field and pressing again refunds the rest. The payment becomes `refunded` with two refunds summing to the total, and the button is disabled.
  7. As the customer, the order page shows a "Refunded" payment status and two credit-note rows.
- `beforeEach`: visits `/en`, calls `cy.restore()`, and visits `/en` again to reset state.

## Relationships
Imports four helpers from `tests/support/e2e/steps.ts`:
- `paymentOfOrder`: reads the order's payment as `admin`.
- `eventually`: polls a query until a predicate holds.
- `orderMailTo`: checks a mail sent to a user.
- `creditNotesOf`: lists the credit notes for an order.

## Notes
- The header comment `// requires-module: account, orders, payments` declares the modules the journey needs.
- Leaving the amount field empty means "refund the rest". The final step relies on this.
- Refund state is polled with `eventually` because refunds land asynchronously. The UI success toast is not treated as proof.
