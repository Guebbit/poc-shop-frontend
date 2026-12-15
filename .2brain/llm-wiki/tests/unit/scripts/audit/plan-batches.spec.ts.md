---
source: tests/unit/scripts/audit/plan-batches.spec.ts
source_sha256: 42fd6687d0cccfdbe2a5e8b8dce6acc3c5eca5ec3cb7f11e3b9b2d4fd04c9f8b
context_sha256: 24fa16d37fec4bbc7ac7cadcfd81f2ca0c0c7f351437a6dcee4a6a849bf6c159
generated_at: 2026-12-14T14:56:16.065426+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/plan-batches.spec.ts

## Purpose
Vitest unit tests for `planBatches`, which splits a design-manual screenshot capture (a manifest of shots) into reviewable batches under an image-token budget and a tile budget.

## Key elements
- `shotOf(module, caseName, id, tiles = 1, tokens = 1000)` — test factory that builds a `DesignShot` with fixed defaults (phone viewport, light theme, `en` locale, `first-paint` state). It generates `tiles` tiles, each with `estimatedTokens: tokens`.
- `budget` — shared budget of `{ imageTokens: 3000, tiles: 20 }`.
- `describe('planBatches')` — test cases:
  - Shots of one module are grouped together. Modules appear in first-seen order (`orders` ['a','c'], then `cart` ['b']).
  - A module splits into numbered batches (`orders-1`, `orders-2`) when the next case would exceed the token budget.
  - A module splits when the next case would exceed the tile budget (budget `{ imageTokens: 60_000, tiles: 3 }`).
  - A single case is never split, even when it alone exceeds the budget. Two shots with the same `caseName` but different viewports stay in one batch.
  - A batch's `tileCount` and `estimatedTokens` are the sums over its tiles (3 tiles × 400 tokens gives 3 and 1200).
  - An empty manifest gives `batches: []` and a `problem` message matching `/nothing was captured/`.

## Relationships
- Imports `planBatches` from `scripts/audit/design-manual/scripts/plan-batches.ts`, the unit under test.
- Imports the `DesignShot` type from `scripts/audit/design-manual/scripts/manifest.ts` to type the fixtures.

## Notes
- The last test calls `planBatches` with no budget argument, so the function has a default budget.
- Batches are named by module, with a `-N` suffix only when the module is split. An unsplit module keeps its plain name.
- The batching unit is the case (`caseName`) within a module, not the individual shot.
