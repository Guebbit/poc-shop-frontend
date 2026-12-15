---
source: src/modules/payments/index.ts
source_sha256: a6c29ab3792d2527487567160b28b11f1f3b6bdaa4e924f0ab41377a1b6750d9
context_sha256: c4a158a8a5add2c41f6e88c8b1945548f411b603c9d9bed52d10e3b479c74979
generated_at: 2026-12-14T12:11:26.993296+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/index.ts

## Purpose
Public barrel for the payments module. It re-exports everything a sibling module is allowed to import, so other modules depend on this one entry point and don't copy payment logic.

## Key elements
- **Re-exported modules** (`export *`): `./enums`, `./refund-notice`, `./store`.
- **Re-exported composables** (`export *`): `use-order-refund`, `use-paged-table`, `use-record-offline-payment`, `use-row-select`.
- **Re-exported components** (default exports renamed to named exports):
  - Lists and tables: `AttentionList`, `AwaitingTransfersTable`, `PaymentsTable`, `RefundsTable`.
  - Disputes: `DisputeBanner`, `OrderDisputes`.
  - Payment entry and selection: `PaidOutsideFields`, `OrderReferenceSearch`, `PaymentMethodSelector`, `RecordOfflinePaymentForm`, `TestCardPicker`.
  - Payment and refund views: `PaymentDrawer`, `PaymentPanel`, `PaymentStatusChip`, `RefundCancelForm`.
  - Transfers: `TransferInstructionsPanel`.

## Relationships
- Re-exports the `.vue` components in `./components/`. This covers all the listed neighbors: `AttentionList`, `AwaitingTransfersTable`, `DisputeBanner`, `OrderDisputes`, `OrderReferenceSearch`, `PaidOutsideFields`, `PaymentDrawer`, `PaymentMethodSelector`, `PaymentPanel`, `PaymentStatusChip`, `PaymentsTable`, `RecordOfflinePaymentForm`, `RefundCancelForm`, `RefundsTable` and `TestCardPicker`.
- It contains no logic of its own.

## Notes
- Unused exports are allowed on purpose. An export nobody imports costs nothing, while a missing one makes the next author copy the logic.
- These are deliberately **not** published:
  - views, routes, the manifest, `response-schemas.ts` and locales;
  - `schemas.ts`, unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The publishing rule is documented in `docs/understand/strategic-ddd.md` §5.
