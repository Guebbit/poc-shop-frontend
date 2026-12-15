---
source: tests/e2e/specs/journeys/cu30-cancel-the-rest.cy.ts
source_sha256: e204e7998f443478d669c2b83fd3037ea909d5d30532a1bb4fccf433a8dfa4e6
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:59:14.156431+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu30-cancel-the-rest.cy.ts

## Purpose
Cypress end-to-end journey "CU30 · Cancel what has not shipped". It covers a customer whose order is partially fulfilled: one of three units has shipped and two have not. The test checks that the order page offers "Cancel what has not shipped" with the refund the server computed (not a sum made on the page), and that a confirm step follows. After confirming, a closed cancellation exists, nothing is left to cancel, the money goes back, and the buyer is mailed. The file declares `requires-module: account, delivery, orders, payments, returns`.

## Key elements
- **`OptionsLike`, `ReturnLike`, `PaymentLike`**: minimal local types for the API responses the story reads. They are the `cancelable` entries from `/returns/options` (`refundAmount`, `shippingRefund`, `lines`), a return's `kind` and `status`, and a payment's stored `status` and derived `displayStatus`.
- **`describe` / `it`**: one scenario, "cancels the unshipped units at the server's refund, and the money goes back". `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Scenario flow** (uses the `order.partiallyFulfilled` subject via `cy.subjectId`):
  1. Log in as `user`. Fetch `GET /returns/options?orderId=…` and assert exactly one `cancelable` group. Keep its refund amount, shipping refund and lines. On the order page, expect one `cancelable-item` and a `cancel-hint`.
  2. Open the cancel dialog. Check that the refund text contains the server's amount to 2 decimals and that the line list matches `"{quantity} × {title}"`. Check the shipping refund too, but only when it is above 0. Click back, confirm the dialog closes, and confirm via `GET /returns?orderId=…` that no `cancellation` exists yet. Then reopen the dialog.
  3. Confirm. The dialog closes, no `cancelable-item` remains, and one `order-return` is shown. The API lists exactly one return, with `kind: cancellation` and `status: closed`.
  4. Wait until the payment's `displayStatus` is `partially_refunded`.
  5. Check the two emails to the buyer: "We received your withdrawal" and "Your refund has been issued".

## Relationships
Imports three helpers from `tests/support/e2e/steps.ts`:
- `eventually` polls a payment lookup until a predicate holds.
- `paymentOfOrder` fetches the order's payment for a user.
- `orderMailTo` asserts that a mail with the given subject reached the buyer for the order.

## Notes
- The stored payment `status` stays `succeeded` during a partial refund. The test therefore asserts on the derived `displayStatus`.
- The refund shown on screen is compared with the server's `/returns/options` figures, and the test never sums line prices itself.
- Asserting zero cancellations before confirming is what shows that opening the dialog and backing out has no side effects.
