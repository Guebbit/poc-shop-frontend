---
source: src/modules/payments/enums.ts
source_sha256: e14e094e01b348c0b44b92b6340b31edc945c81a0d8e7a4b3844e57113bdbdfa
context_sha256: 1f5e2df00334ee5b02892408f2c5a02fe1c5e12da0e3a99318156fc448ac23ad
generated_at: 2026-12-19T11:35:44.617520+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/enums.ts

## Purpose
Re-exports the runtime enum constants from the generated API (`@api`) that the payments module's templates branch on. The file's own comment says a `.vue` file may not import `@api` directly, so the enums are re-exported here. They cover payment, refund and outside-money vocabulary: list filters, sorts and the offline-payment form's methods.

## Key elements
All exports are plain re-exports from `@api`. The file defines no logic of its own.
- `OutsideMoneyMethod`: methods for money received outside the system.
- `PaymentDisplayStatus`: display status of a payment.
- `PaymentMethodKind`: kind of payment method.
- `PaymentSortItem`: sort options for payment lists.
- `PaymentAttentionKind`: kinds of payments that need attention.
- `RefundStatus`: status of a refund.
- `RefundReason`: reason for a refund.
- `RefundFailureReason`: reason a refund failed.

The descriptions above are inferred from the names. The file itself documents only the groupings in the module comment.

## Relationships
- `src/modules/payments/index.ts` publishes these enums through the module barrel. Siblings are meant to read them from `@/modules/payments`.
- The neighbor components are `AttentionList.vue`, `PaidOutsideFields.vue`, `PaymentsTable.vue`, `RecordOfflinePaymentForm.vue` and `RefundsTable.vue`. They are the module's templates, which branch on these constants. The file's comment points them at the barrel instead of `@api`.

## Notes
- The enums are re-exported one at a time as named exports, so each one is available at runtime and not only as a type.
- To add an enum, add it to this export list. It then reaches siblings through the barrel.
