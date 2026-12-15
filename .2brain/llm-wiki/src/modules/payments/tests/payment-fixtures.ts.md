---
source: src/modules/payments/tests/payment-fixtures.ts
source_sha256: b2bba1bc7b30b4bcc6a10412b3aea6b7de01932c093d8e91f7cdb68556ec60a6
context_sha256: 09f6c0cc2b3e49f6b7724ca97125934907d15888026cb1eaee5157c2e9f68e6b
generated_at: 2026-12-14T12:15:21.905534+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payment-fixtures.ts

## Purpose
Test-support module that provides a typed factory for building `Payment` objects in the payments module's unit tests. Each payment is validated against the generated `GetPaymentResponse` schema, so fixtures can't drift from the API contract.

## Key elements
- `aPayment(overrides?: Partial<Payment>): Payment` is the only export. It builds a `Payment` through `contractBody<Payment>(GetPaymentResponse, {...})`. The base values are:
  - `id: 'pay-1'`, `orderId: 'o1'`, `amount: '50.00'`, `currency: 'EUR'`, `amountRefunded: '0.00'`, `refunds: []`
  - `status` and `displayStatus` both `'succeeded'`, `provider: 'fake'`, `method: 'card'`
  - `orderNumber: '2026-000001'`, `email: 'ada@example.com'`, `createdAt: '2026-03-04T10:00:00Z'`
  - an `actions` object with every capability off: `pay`, `sync`, `refund`, `syncRefunds` and `recordLateTransfer` are `false`, and `settleRefundByHand` and `cancelRefund` are `[]`
- `overrides` are spread last, so a case only sets the fields it cares about.

## Relationships
- It imports `contractBody` from `tests/support/unit/orval-fixture-schema.ts`, which does the schema parsing.
- It imports `GetPaymentResponse` from `@api/schemas` and the `Payment` type from `@types`.
- The payments specs in the same `tests/` folder consume it: `dispute-banner`, `payment-drawer`, `payment-panel`, `payments-list-refused-refund`, `payments-list-view`, `payments-tables`, `store`, `use-order-refund` and `use-record-offline-payment`.

## Notes
- The shallow `...overrides` spread replaces nested objects wholesale. Overriding `actions` means supplying the full `actions` object, not just the one flag you want to change.
- The default is a succeeded, fully non-actionable payment. Specs that need refund, pay or sync behavior must enable those actions explicitly.
- The header comment says every factory in `tests/support/unit/fixtures.ts` is proven the same way.
