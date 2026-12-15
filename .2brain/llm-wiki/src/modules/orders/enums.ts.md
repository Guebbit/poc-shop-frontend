---
source: src/modules/orders/enums.ts
source_sha256: 142ed4cfbc65d6b3bd37d090e9c7ccb29112b3cf1269985e475ebc6073cf7225
context_sha256: 370e4fa04c746ba43d9bb975f80f089260b69b43abef9f1392065726f45b1e1f
generated_at: 2026-12-14T11:53:56.686473+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/enums.ts

## Purpose
Re-exports the runtime enum constants that the orders module's templates need from the generated API (`@api`). A `.vue` file may not import `@api` directly, so this file exposes the enums for them. They cover order lifecycle and list vocabulary: a status badge's colour, and the list's filter and sort selects.

## Key elements
- `DeletedFilter`: re-exported from `@api`.
- `OrderStatus`: re-exported from `@api`.
- `OrderFulfillmentFilter`: re-exported from `@api`.
- `OrderSortItem`: re-exported from `@api`.
- `OrderPaymentStatus`: re-exported from `@api`.
- `OrderReturnStatus`: re-exported from `@api`.

The file defines no logic of its own. It only contains the re-export statement.

## Relationships
- `src/modules/orders/index.ts`: the barrel publishes these enums, so sibling modules read them from `@/modules/orders`.
- `src/modules/orders/views/OrdersList.vue`: a template in this module that uses these enums. Its status badge colour and its filter and sort selects branch on them.

## Notes
- The source of truth for the enums is the generated API. Change them there, not here.
- To expose a new enum, add it to this export list. The enums are re-exported one at a time, not with a wildcard.
