---
source: src/modules/payments/enums.ts
source_sha256: e14e094e01b348c0b44b92b6340b31edc945c81a0d8e7a4b3844e57113bdbdfa
context_sha256: 3b8dc459305d95d195ff819df43e43610958fb70c6170f413b233dfd16f36904
generated_at: 2026-12-14T12:11:12.639122+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/enums.ts

## Purpose
Re-exports the runtime enum constants that the payments module's templates branch on, taken from the generated API (`@api`). Per the file's own comment, a `.vue` file may not import `@api` itself, so the enums are re-exported here by name. They cover payment, refund and outside-money vocabulary: the lists' filters and sorts, and the offline-payment form's methods.

## Key elements
All exports are re-exports from `@api`. The file defines no logic of its own.
- `OutsideMoneyMethod`: methods for money paid outside the system.
- `PaymentDisplayStatus`: display status of a payment.
- `PaymentMethodKind`: kind of payment method.
- `PaymentSortItem`: sort options for payment lists.
- `PaymentAttentionKind`: kinds of payments that need attention.
- `RefundStatus`: status of a refund.
- `RefundReason`: reason for a refund.
- `RefundFailureReason`: reason a refund failed.

## Relationships
- `src/modules/payments/index.ts` publishes these enums through the module barrel. The file's comment says siblings read them from `@/modules/payments`.
- The graph links these components to this file:
  - `PaymentsTable.vue`
  - `RefundsTable.vue`
  - `RecordOfflinePaymentForm.vue`
  - `PaidOutsideFields.vue`

  The header comment names filters, sorts and the offline-payment form's methods as the consumers. The file doesn't show which component uses which enum.

## Notes
- The enums are runtime values, not just types, because templates branch on them.
- To add an enum, export it here by name and make sure the barrel re-exports it. Don't import `@api` directly from a `.vue` file.
