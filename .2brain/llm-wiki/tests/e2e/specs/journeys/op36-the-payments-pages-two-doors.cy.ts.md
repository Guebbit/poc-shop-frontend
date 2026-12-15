---
source: tests/e2e/specs/journeys/op36-the-payments-pages-two-doors.cy.ts
generated_at: 2026-12-14T14:16:21.800830+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op36-the-payments-pages-two-doors.cy.ts

## Purpose
A Cypress end-to-end journey (OP36) covering two ways a moderator works the payments page. First, the Awaiting tab: a row for an unpaid bank transfer opens the payment drawer, the drawer links to the order, the transfer is recorded there, the row disappears from the tab, and the buyer is emailed. Second, a card payment is refunded from its drawer, where answering No writes nothing and answering Yes refunds the remainder. The buyer ends up with a refund and a credit note. The file declares `// requires-module: account, orders, payments`.

## Key elements
- `PaymentLike`: local interface with only `amountRefunded: string`, the part of a payment this story reads.
- `NOTHING_REFUNDED` (`'0.00'`): expected refunded amount for an untouched payment, as decimal text with two places.
- `beforeEach`: visits `/en`, restores state, then visits `/en` again.
- The single `it` runs in two parts, each wrapped in a subject-id lookup:
  - **Transfer part** (`order.awaitingTransfer`):
    - Logs in as `moderator` and opens `/en/sales/payments?tab=awaiting`.
    - Clicks the awaiting row whose order link matches the order id.
    - Clicks `drawer-open-order` and checks the URL ends in `/orders/<id>/edit`.
    - Submits `record-offline-submit`, then asserts there is no `record-offline-payment-error`.
    - Asserts through the API that the order status is `paid`.
    - Reloads the Awaiting tab and checks the row is gone.
    - Looks up the `user` account's email and expects a `payments.payment-received` email to it.
  - **Card refund part** (`order.paidExpress`):
    - Searches payments by order id and opens the single matching row.
    - Clicks refund, then cancels the dialog, and checks `amountRefunded` is still `0.00`.
    - Clicks refund again and confirms, and checks the drawer closes.
    - Opens the Refunds tab, filters by order id, and expects one `refund-order-link`.
    - As `user`, asserts `amountRefunded > 0` and that `/orders/<id>/credit-notes` has at least one item.

## Relationships
- `tests/support/e2e/steps.ts`: provides `paymentOfOrder`, which is called with a role and an order id and returns the payment so `amountRefunded` can be asserted.
- `scripts/e2e/mail-filters.ts`: provides `byTemplate`, used to build the email matcher for `payments.payment-received`.

## Notes
- The test is one long `it` with step markers rather than several small tests.
- Selectors rely on `data-test` attributes.
- The second `cy.visit('/en')` after the restore appears to reload the app against the restored data.
- The refund assertions read the payment through different roles: `moderator` before the refund and `user` afterwards.
