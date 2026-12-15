---
source: scripts/e2e/shot-size.ts
source_sha256: c9dd30d220e2bf0f8c23b259b0249e55bea274f3027212e6a4ee48619a310e15
context_sha256: 3d14e678e3400e9ac9ab5fab4acff79ea7c2d05ee7344a2de1dd95aed5615982
generated_at: 2026-12-14T09:38:22.346455+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/shot-size.ts

## Purpose
Guards the E2E screenshot baselines against bad captures. It compares a screenshot's pixel size with the page's own viewport size and explains why the shot can't stand for that viewport. It exists so that a clipped or wrongly scaled screenshot is never recorded as a baseline.

## Key elements
- `ShotSize` (interface): a `{ width, height }` pixel size.
- `shotSizeProblem(actual, expected)`: returns `undefined` when the sizes match exactly. Otherwise it returns a human-readable message. `actual` is the PNG's size. `expected` is the page's `innerWidth` × `innerHeight`.
  - If the shot is exactly double in both dimensions, the message blames a device pixel ratio of 2 and says baselines must be recorded at 1.
  - For any other mismatch, the message says the browser window is smaller than the viewport and points to `scripts/e2e/browser-launch.ts`.

## Relationships
- `tests/unit/scripts/e2e/shot-size.spec.ts` is the unit test for this module.
- `tests/support/e2e/design-capture.ts` and `tests/support/e2e/visual-task.ts` are its neighbors in the dependency graph. The file itself doesn't show how they use it.

## Notes
- The check is meant to run before any baseline logic, including update mode, so a bad shot can't be recorded in either path.
- The function only compares sizes. It has no dependencies and does no I/O.
- Any mismatch that isn't an exact 2× doubling in both dimensions is reported as a clipped window. That includes a shot that is larger than the viewport but not doubled.
- The clipped-window message mentions `scripts/e2e/browser-launch.ts` as text only. There is no import.
