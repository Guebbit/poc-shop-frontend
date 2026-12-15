---
source: src/modules/stats/domain/figures.ts
source_sha256: 2b9c2f840cf8f274f38f012e39e09b38198dd9dcbad2605c5e4988dc82cd6ae5
context_sha256: c4ade5bb780b7d3a14a335b0d4c3f4a0c7b05c1b065f7cab30eb7701c60cf6fb
generated_at: 2026-12-14T12:51:10.313571+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/figures.ts

## Purpose
Small, pure rules over the numeric figures returned by the stats API. It holds the logic for comparing a figure to the previous period and for deciding whether a change is small enough to display as "no change".

## Key elements
- `percentChange(current, previous)`: Returns the change as a fraction, so `0.1` means +10%. It computes `(current - previous) / Math.abs(previous)`. It returns `undefined` when `previous` is `0`, because a percentage of zero is not a number.
- `isFlat(change)`: Returns `true` when `Math.abs(change) < 0.0005`. That is the point where the change rounds to zero at the one decimal the cards show. It takes a fraction from `percentChange`.

## Relationships
- `src/modules/stats/domain/index.ts`: The domain module's index, a neighbor in the dependency graph. It is presumably where these functions are exposed to the rest of the module.
- `src/modules/stats/components/SalesSection.vue`: A neighbor in the dependency graph, on the UI side. The "cards" and "arrow" wording in the doc comments suggests that is where these rules are used.
- `src/modules/stats/tests/domain.spec.ts`: The domain tests, a neighbor in the dependency graph.

## Notes
- `percentChange` can return `undefined`, so callers must handle that before passing the result to `isFlat`, which takes a `number`.
- Dividing by `Math.abs(previous)` means the sign of the result follows the direction of the move, even when `previous` is negative.
- The `0.0005` threshold in `isFlat` is tied to one-decimal percentage display: `0.0005` as a fraction is 0.05%. If the display precision changes, the threshold has to change with it.
