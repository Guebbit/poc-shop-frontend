---
source: src/modules/delivery/enums.ts
source_sha256: 36082adc1e2505d9922eac61b2cd8a035ed036e1b017b3ea7d5304ee6b5ddaec
context_sha256: e62c8359d4cd57557a4a896837098e5713840c40dcb83221e3b5eb95f5cdc7d4
generated_at: 2026-12-14T11:10:24.385527+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/enums.ts

## Purpose
Re-exports the runtime enum constants that the delivery module's templates branch on, taken one at a time from the generated API (`@api`). It exists because a `.vue` file may not import `@api` itself, so components get these enums through this file instead.

## Key elements
- `PreorderFulfillmentState`: the preorder board's state filter.
- `ShipmentLostReason`: reasons for the shipment lost dialog.
- `HoldFulfillmentOrderRequestReason`: reasons for the hold dialog.

## Relationships
- `src/modules/delivery/index.ts`: the barrel publishes these enums, so siblings read them from `@/modules/delivery`.
- `HoldDialog.vue`, `ReportLostDialog.vue` and `PreorderFulfillmentTable.vue`: consume the enums that match their dialogs and filter (hold reasons, lost reasons, preorder state).

## Notes
- The file contains only re-exports from `@api` and no logic. To add an enum, add it to the export list here.
