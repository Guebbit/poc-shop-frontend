---
source: tests/e2e/specs/journeys/op23-cash-goes-back-by-hand.cy.ts
source_sha256: 48770966d3bc1ea837dd26a145b8b5e9ec6659c3c2590488e41df5064cae752e
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:13:42.944710+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op23-cash-goes-back-by-hand.cy.ts

## Purpose
Cypress end-to-end journey "OP23 · Cash goes back by hand". It verifies that cancelling an order paid in cash with a refund only opens a pending refund, since there is no provider to return the money. A moderator must hand the cash back and press "Mark returned" before the payment reads as refunded by hand, with no provider called. It also checks that the invoice stays downloadable throughout and that a credit note is added. The file declares `// requires-module: account, orders, payments`.

## Key elements
- `PaymentLike` (interface): the slice of a payment the test reads: `displayStatus`, `method`, `status`, `amountRefunded`, `refunds[].settledByHand`, and `actions.refund` / `actions.settleRefundByHand`.
- `describe('OP23 · Cash goes back by hand')`: holds a single test. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The test uses the seeded subject `order.paidOffline` and logs in as `moderator`. It runs these steps:
  1. Open the order and confirm `payment-offline-detail` is shown. Download the invoice once and assert a 200 response with `application/pdf`.
  2. On the edit page, click `button-cancel-and-refund`. Poll until `displayStatus` is `refund_pending`, the method is not `card`, `settledByHand` is undefined, and `settleRefundByHand` has one entry. The order page shows `payment-refund-pending` and not `payment-refunded-by-hand`.
  3. Check that `button-refund-only` is disabled, because the record already holds the refund.
  4. Click the single `button-mark-returned-*` button and confirm in `app-dialog-confirm`. The button disappears and there is no `order-edit-actions-error`. The payment becomes `refunded`, `settledByHand` is `true`, and `settleRefundByHand` is empty. The order page shows `payment-refunded-by-hand`.
  5. Check that there is exactly one credit note (`order-credit-note-row`) and that `order-download-invoice` still exists.

## Relationships
Imports `creditNotesOf`, `eventually` and `paymentOfOrder` from `tests/support/e2e/steps.ts`.
- `paymentOfOrder<PaymentLike>('moderator', orderId)` reads the order's payment.
- `eventually(...)` polls it until `displayStatus` is `refund_pending`.
- `creditNotesOf('moderator', orderId)` reads the credit notes, whose `items` are asserted to have length 1.

## Notes
- The invoice is downloaded only once, because the invoicing budget is spent per download.
- The test checks state in two ways: through the API helpers (`paymentOfOrder`, `creditNotesOf`) and through `data-test` selectors in the UI.
- The refund's `settledByHand` stays `undefined` (not `false`) until an operator confirms it.
