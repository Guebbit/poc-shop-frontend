---
source: tests/e2e/specs/journeys/op46-a-counter-sale-is-refunded-by-bank-transfer.cy.ts
source_sha256: e16dac4eaea42ae536c66499be03594b725ce1187a84706f8a1992ed607f176b
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:18:25.507670+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op46-a-counter-sale-is-refunded-by-bank-transfer.cy.ts

## Purpose
Cypress end-to-end journey "OP46": a customer with an account buys at the counter (staff raise the order in the customer's name, paid by bank transfer) and later returns the product. The admin receives the return and, in the same step, records that the refund was "already paid outside" by bank transfer with a reference. The test checks that the refund is settled at once, nothing is owed, no task opens, and the customer sees the closed return in their own account. Only an admin can do this in one step, since it needs both receiving a return and creating a refund.

## Key elements
- `// requires-module:` header — lists the modules the journey needs: account, delivery, inventory, orders, payments, products, returns, shop-tasks, tasks.
- `TRANSFER_REFERENCE` — the constant `'TRF-OP46-0001'`, typed into the payment reference field.
- `ReturnLike`, `PaymentLike`, `AccountLike` — minimal interfaces for the parts of API responses the test reads (return `status`; payment `displayStatus`, `refunds[].settledByHand`, `actions.settleRefundByHand`; account `email`).
- `describe` / `it` — a single test. `beforeEach` visits `/en`, restores state, then visits `/en` again.

Flow of the test:
1. Create a product with 5 on hand and read the `user` account's email through the API.
2. Log in as `admin` and run `counterSale` with `paidBy: 'Bank transfer'` and that account email. Then call `openStaffReturn` for quantity 1 with reason `Other`.
3. On `/en/returns/{id}`, tick the paid-outside switch, pick "Bank transfer" as the method, type the reference, and click `return-receive`.
4. Use `eventually` to wait until the return's status is `closed`. Use `paymentOfOrder` to assert the refund has `settledByHand === true`, `displayStatus === 'refunded'`, and no `settleRefundByHand` actions.
5. Assert the order edit page has no `button-mark-returned-*`. Assert `/en/tasks` shows "No messages yet" with no `task-item`. Assert a `/tasks/search` for `manual_refund_owed` returns zero items.
6. Switch to the `user` account, open the return from `/en/returns`, and assert the status reads "Closed", `return-refund` exists, and `return-staff-actions` has no buttons.

## Relationships
Imports four helpers from `tests/support/e2e/steps.ts`: `counterSale`, `eventually`, `openStaffReturn` and `paymentOfOrder`. These do the setup, polling and payment lookup. That file is the only dependency this spec imports.

## Notes
- The tasks-inbox check relies on the seed having no tasks, so a clean inbox is the "No messages yet" empty state rather than a row.
- The final order of checks is an admin-side verification followed by a customer-side read-only check.
