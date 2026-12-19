---
source: tests/e2e/specs/journeys/op36-the-payments-pages-two-doors.cy.ts
generated_at: 2026-12-19T12:07:34.486974+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op36-the-payments-pages-two-doors.cy.ts

## Purpose
Cypress end-to-end journey "OP36" covering two ways a moderator works from the payments page. First, the Awaiting tab: a bank-transfer row opens the payment drawer, the drawer links to the order, and recording the offline payment there removes the row and emails the buyer. Second, a card payment is refunded from its drawer, where answering No changes nothing and answering Yes refunds the remainder. The file is tagged `// requires-module: account, orders, payments`.

## Key elements
- `PaymentLike` is a local interface with only `amountRefunded: string`, the part of a payment this test reads.
- `NOTHING_REFUNDED` is the constant `'0.00'`, the expected refunded amount of an untouched payment.
- `describe('OP36 · …')` has a `beforeEach` that visits `/en`, restores state, then visits `/en` again.
- A single `it` runs two phases, each marked with a step label:
  1. **Transfer phase**, using the `order.awaitingTransfer` subject:
     - Log in as `moderator` and open `/en/sales/payments?tab=awaiting`.
     - Click the row whose order link matches the transfer ID. This opens `payment-drawer`.
     - Click `drawer-open-order` and expect the URL to match `/orders/<id>/edit`.
     - Click `record-offline-submit`, expect no `record-offline-payment-error`, and expect the order's API status to be `paid`.
     - Revisit the Awaiting tab and expect the row to be gone.
     - Expect an email to the `user` account with template `payments.payment-received`.
  2. **Card refund phase**, using the `order.paidExpress` subject:
     - Filter payments by order ID and open the single resulting row.
     - Click `drawer-refund`, then cancel in the dialog. Expect `amountRefunded` to still be `'0.00'`.
     - Click refund again and confirm. The drawer should close.
     - Open the Refunds tab, filter by order ID, and expect one `refund-order-link`.
     - As `user`, expect `amountRefunded` to be above 0 and `/orders/<id>/credit-notes` to return at least one item.

## Relationships
- `tests/support/e2e/steps.ts` provides `paymentOfOrder<T>(role, orderId)`. The test uses it to read a payment's `amountRefunded` as `moderator` and as `user`.
- `scripts/e2e/mail-filters.ts` provides `byTemplate(...)`. The test passes it to the email assertion to match the `payments.payment-received` email.

## Notes
- Both phases share one `it`, so a failure in the transfer phase prevents the refund phase from running.
- The test also relies on custom Cypress commands that are not defined in this file, for example for restoring state, resolving subject IDs, logging in, calling the API as a role, looking up an account, and checking sent email.
- Selectors use `data-test` attributes throughout. The Awaiting row is found through its order link's `href*=<id>`, then `.closest('[data-test=awaiting-row]')`.
- `amountRefunded` is compared as a decimal string for the zero case. For the refunded case it is converted with `Number` and checked to be greater than 0.
