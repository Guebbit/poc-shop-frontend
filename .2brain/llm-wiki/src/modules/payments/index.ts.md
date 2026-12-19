---
source: src/modules/payments/index.ts
source_sha256: 527eb4b5efd14108c53e66c0796eaebd57ba2d0c31b974ed336ff1e69a47ab97
context_sha256: b8c93a9c8f5dfeb85e89ec310eef4d21be11ffe71b1efa4650c91ccd4e4264ee
generated_at: 2026-12-19T11:35:55.249028+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/index.ts

## Purpose
Public barrel for the payments module. It lists everything a sibling module may import from payments, so other modules import from this entry point and don't reimplement the logic.

## Key elements
- **Re-exported modules (`export *`):** `./enums`, `./refund-notice`, `./store`.
- **Re-exported composables (`export *`):**
  - `use-order-refund`
  - `use-paged-table`
  - `use-record-offline-payment`
  - `use-row-select`
- **Re-exported components** (each default export is republished under a named export):
  - Lists and tables: `AttentionList`, `AwaitingTransfersTable`, `PaymentsTable`, `RefundsTable`
  - Disputes: `DisputeBanner`, `OrderDisputes`
  - Payment display and selection: `PaymentDrawer`, `PaymentPanel`, `PaymentStatusChip`, `PaymentMethodSelector`
  - Forms and form fields: `PaidOutsideFields`, `RecordOfflinePaymentForm`, `ReconcilePaymentForm`, `RefundCancelForm`
  - Search: `OrderReferenceSearch`
  - Other: `TestCardPicker`, `TransferInstructionsPanel`

## Relationships
- It re-exports 15 components from `./components/`: `AttentionList`, `AwaitingTransfersTable`, `DisputeBanner`, `OrderDisputes`, `OrderReferenceSearch`, `PaidOutsideFields`, `PaymentDrawer`, `PaymentMethodSelector`, `PaymentPanel`, `PaymentStatusChip`, `PaymentsTable`, `ReconcilePaymentForm`, `RecordOfflinePaymentForm`, `RefundCancelForm` and `RefundsTable`. It does no work beyond re-exporting.
- It contains no logic. Each component is imported by its own `.vue` file path.

## Notes
- Unused exports are intentional. An export nobody imports yet costs nothing, and a missing one makes the next author copy the logic.
- Some things are deliberately not exported: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also not exported unless a sibling imports it. Exporting it would pull the generated Zod contract into the entry chunk. `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets that chunk.
- The rule behind the barrel is documented in `docs/understand/strategic-ddd.md` §5.
