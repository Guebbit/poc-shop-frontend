---
source: src/modules/cart/tests/quantity.spec.ts
source_sha256: 5cd83396c7b0fa55aeecfbd3147556ea804d47fa838796686ae4278486476812
context_sha256: bb30b46f115f88e403e9428fd72b6bff0c63f0f7f8564395b1b79fcede0ac22e
generated_at: 2026-12-14T11:04:39.629359+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/quantity.spec.ts

## Purpose
Vitest unit tests for the cart quantity rules in `src/modules/cart/domain/quantity.ts`. The tests are pure: no `mount`, no Pinia, no HTTP. They call the rules with plain arguments and assert on the returned verdict.

## Key elements
- **`describe('steppedQuantity')`**: covers the basic step behaviour.
  - Stepping up (2, +1 → 3) and down (3, -1 → 2).
  - Clamping at the floor of 1: (1, -1 → 1) and an overshoot (2, -50 → 1).
  - A line already below the floor (0, -1) comes back up to 1.
- **`describe('steppedQuantity with what can be bought')`**: covers the optional third argument, the purchasable limit.
  - A raise stops at the limit (2, +1, limit 3 → 3; 3, +1, limit 3 → 3).
  - A line already above the limit is never raised but can still be lowered (5, +1, 3 → 5; 5, -1, 3 → 4).
  - With no limit, raising is unrestricted (5, +1 → 6).
- **`describe('clampToAvailable')`**: a table-driven `it.each` over `(wanted, held, available)`. Each row expects `{ quantity }`, plus a `code` only when the result was clamped.
  - `available` undefined or sufficient: the wanted quantity passes through with no code.
  - Over `available`: quantity is clamped to `available` with `MERCHANDISE_NOT_ENOUGH_STOCK`.
  - `held` already above `available`: wanted values at or below `held` pass through (6 with 8 held → 6). Higher values are clamped to `held` with `MERCHANDISE_NOT_ENOUGH_STOCK` (9 with 8 held → 8).
  - `available` of 0: the code is `MERCHANDISE_OUT_OF_STOCK`. Quantity is 0, or `held` when more is already held (9, 8 held → 8).

## Relationships
- Imports `steppedQuantity` and `clampToAvailable` from `../domain` (`src/modules/cart/domain/index.ts`), the domain barrel.
- Tests the rules implemented in `src/modules/cart/domain/quantity.ts`, which the barrel exposes.

## Notes
- The floor test deliberately asserts the literal `1`, taken from the `openapi.yaml` `minimum: 1`, and not the module's `MIN_LINE_QUANTITY`. If the constant drifts from the API contract, the test fails.
- The floor is tested through the clamp (`steppedQuantity`), not through a predicate. The file's header notes that `SignedInCart.vue` compares against `MIN_LINE_QUANTITY` inline, and that `steppedQuantity` must still hold when a double click outruns that guard.
- The "below the floor" case is marked defensive in the file. A line should never be below the floor in practice.
