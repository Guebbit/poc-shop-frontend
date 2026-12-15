---
source: tests/unit/scripts/e2e/shot-size.spec.ts
source_sha256: d615b4612e568523bebbc4b815788a6e1bbd8c0275216d677fa0a65ec54929b4
context_sha256: d7a52a1d642ab22a3cc30867a81cebe51cff2c742013d137f4a6414cfaa23efc
generated_at: 2026-12-14T15:01:16.919104+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/shot-size.spec.ts

## Purpose
Vitest unit tests for `shotSizeProblem` from `scripts/e2e/shot-size.ts`. The module's stated goal is that a clamped screenshot never becomes a baseline. The tests check that a screenshot whose size doesn't match the viewport is reported with a useful diagnosis.

## Key elements
- `describe('shotSizeProblem')` contains three cases. Each calls `shotSizeProblem(shotSize, viewportSize)` with `{ width, height }` objects.
  - **Exact match** (390x844 shot, 390x844 viewport): asserted with `toBeUndefined()`, meaning no problem is reported.
  - **Shot shorter than viewport** (390x720 shot, 390x844 viewport): returns the exact message `the shot is 390x720 but the viewport is 390x844: the browser window is smaller than the viewport (see scripts/e2e/browser-launch.ts)`.
  - **Shot exactly double** (780x1688 shot, 390x844 viewport): returns a message containing `device pixel ratio is 2`.

## Relationships
- Imports `shotSizeProblem` from `scripts/e2e/shot-size.ts`, the only module under test.

## Notes
- The first argument is the actual shot size and the second is the viewport size, judging by the message wording.
- A matching size is expected to yield an undefined result (`toBeUndefined()`). The mismatch cases return strings.
- The window-too-small test asserts the full message with `toBe`, so rewording it breaks the test. The message mentions `scripts/e2e/browser-launch.ts` only as text inside the string. The pixel-ratio test only uses `toContain`.
