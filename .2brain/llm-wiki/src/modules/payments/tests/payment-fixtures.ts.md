---
source: src/modules/payments/tests/payment-fixtures.ts
source_sha256: 6986864331373fbf919950e926ba46fa30e3b9e1ad9b2dd5e522b065d52e626c
context_sha256: 09f6c0cc2b3e49f6b7724ca97125934907d15888026cb1eaee5157c2e9f68e6b
generated_at: 2026-12-19T11:37:14.101525+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payment-fixtures.ts

## Purpose
Provides a typed test factory for `Payment` objects used by the payments module's unit tests. It builds each payment through the generated API response schema, so fixtures can't drift from the real contract.

## Key elements
- `aPayment(overrides?: Partial<Payment>): Payment` is the only export. It returns a valid payment as `GET /payments` answers it for staff, with `overrides` spread last so a case sets only the fields it cares about.
- Default values:
  - Identity and amounts: `id: 'pay-1'`, `orderId: 'o1'`, `amount: '50.00'`, `currency: 'EUR'`, `amountRefunded: '0.00'`, `refunds: []`.
  - Status and provider: `status` and `displayStatus` are both `'succeeded'`, `provider: 'fake'`, `method: 'card'`.
  - Customer and order: `orderNumber: '2026-000001'`, `email: 'ada@example.com'`, `createdAt: '2026-03-04T10:00:00Z'`.
  - `actions`: every flag is `false`, and `settleRefundByHand` and `cancelRefund` are empty arrays. The flags are `pay`, `sync`, `refund`, `syncRefunds`, `reconcile` and `recordLateTransfer`.

## Relationships
- It imports `contractBody` from `tests/support/unit/orval-fixture-schema.ts`. That helper validates the body against the generated `GetPaymentResponse` schema from `@api/schemas`.
- The payments specs in the same folder are its consumers. They are `dispute-banner`, `payment-drawer`, `payment-panel`, `payments-list-refused-refund`, `payments-list-view`, `payments-tables`, `store`, `use-order-refund` and `use-record-offline-payment`.
- The `Payment` type comes from `@types`.

## Notes
- Overrides are merged into the body before schema validation, because `contractBody` receives the spread result. An override that breaks the schema is therefore rejected rather than silently accepted. The code doesn't show whether `contractBody` throws.
- The defaults describe a succeeded payment with no actions allowed. Tests that need refund, sync or reconcile behaviour must set the relevant `actions` flags through `overrides`.
- `overrides` is shallow. Passing `actions` replaces the whole object, not individual flags.
- The header comment says this follows the convention of the factories in `tests/support/unit/fixtures.ts`.
