---
source: src/modules/cart/domain/quantity.ts
source_sha256: 577a3bdb246715a092e7c9719018e6944a4df9b2ff1ae716a21f0f8c443215da
context_sha256: 80904aa5ae4e61fc375b5d4d591bcfde908fc3d6cbdfd972a21c07f3344dd27a
generated_at: 2026-12-14T10:51:32.303388+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/quantity.ts

## Purpose
Pure cart-line quantity rules (no Vue, no store). It defines the minimum line quantity and the stock-clamping and stepping logic. A line cannot reach zero by stepping, because zero is a removal and is a separate call. The guest cart uses these functions as its own copy of the server's stock rule for the signed-in cart.

## Key elements
- `MIN_LINE_QUANTITY` (`1`): the smallest a line may be. Below this, remove the line instead of updating it.
- `clampToAvailable(wanted, held, quantityAvailable)`: caps a write at what can be bought. It returns `{ quantity, code? }`.
  - If `quantityAvailable` is `undefined`, there is no limit and `wanted` is returned as-is.
  - Otherwise `quantity = min(wanted, max(held, quantityAvailable))`. A line already above the available number is never lowered by a write that didn't ask for it. Lowering stays allowed, and raising stops at what the line already holds.
  - If the result is below `wanted`, `code` is `MERCHANDISE_OUT_OF_STOCK` when `quantityAvailable === 0`, and `MERCHANDISE_NOT_ENOUGH_STOCK` otherwise. These mirror Shopify's cart warnings (`CartWarningCode` from `@types`).
- `steppedQuantity(quantity, step, quantityAvailable?)`: returns the quantity a step lands on.
  - Only a positive `step` is capped by availability, with the same "never raise a line already above the limit" rule.
  - The result is floored at `MIN_LINE_QUANTITY`.
  - It clamps rather than trusts the caller, because a double click can outrun the disabled guard.

## Relationships
- `src/modules/cart/domain/index.ts`: the domain barrel for this module. It is the likely re-export point for these helpers.
- `src/modules/cart/composables/use-line-quantity.ts` and `src/modules/cart/store.ts`: dependency-graph neighbors on the consuming side. Their exact call patterns are not visible from this file.
- `src/modules/cart/tests/quantity.spec.ts`: the spec for these functions.
- Imports only the `CartWarningCode` type from `@types`.

## Notes
- `clampToAvailable` reports a warning code only when it clamps. `steppedQuantity` returns a bare number with no code.
- `steppedQuantity` never returns less than `MIN_LINE_QUANTITY`. Removing a line (zero) must go through a different call.
- A negative `step` is never capped by availability, so lowering is always allowed.
- Further background is in `docs/understand/domain-layer.md` (referenced by the file's `@see` tag).
