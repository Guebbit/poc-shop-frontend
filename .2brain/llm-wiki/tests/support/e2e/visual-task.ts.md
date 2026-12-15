---
source: tests/support/e2e/visual-task.ts
source_sha256: 2fd5de5ff8638c91bbcb41737cb004995d0b32e63dfb0b9bb355bfb856ec5cf2
context_sha256: 73f886333bbfa18d552ab63deef8d85bd5978797a5d3b4db2a01cad4bc66308b
generated_at: 2026-12-14T14:30:46.363023+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/visual-task.ts

## Purpose
Implements the image comparison behind Cypress' `compareSnapshot` command. It runs in Cypress' Node process (registered as a task in `cypress.config.ts`) because the browser cannot read the committed baseline PNGs. It is hand-rolled around `pixelmatch` instead of using a visual-regression plugin, so the tolerance and the missing-baseline behaviour are visible and editable in the boilerplate.

## Key elements
- `compareSnapshot(options): CompareResult`: compares one screenshot against its baseline and returns `{ passed, message }`.
- `CompareOptions`: input with `name`, `actualPath` (absolute path of the screenshot), `specRelative` (repo-relative path of the spec), `expected` (the `ShotSize` the page had), `diffDirectory`, and `update`.
- `CompareResult`: `passed` plus a human-readable `message` for the failure output.
- `PIXEL_THRESHOLD` (0.15): per-pixel colour tolerance passed to `pixelmatch`. It absorbs antialiasing and font-rendering differences.
- `MAX_DIFFERING_RATIO` (0.002): fraction of pixels allowed to differ before the test fails.

The outcomes are checked in this order:
1. **Wrong size.** If `shotSizeProblem` reports a mismatch with the expected viewport size, the comparison fails. This happens even in update mode.
2. **Update mode.** Writes the baseline to `<spec dir>/__snapshots__/<name>.png` and passes.
3. **No baseline.** Fails, and writes the shot to `<diffDirectory>/<name>.new.png` rather than into `__snapshots__`.
4. **Dimensions differ from the baseline.** Fails immediately.
5. **Same size.** Runs `pixelmatch`. It passes if the differing ratio is at most `MAX_DIFFERING_RATIO`. Otherwise it fails and writes `<name>.diff.png` to `diffDirectory`.

## Relationships
- `cypress.config.ts`: registers `compareSnapshot` as a Cypress task, which is how browser-side test code reaches this Node code.
- `scripts/e2e/shot-size.ts`: supplies `shotSizeProblem` and the `ShotSize` type. They are used to check that the PNG is exactly the page's `innerWidth` × `innerHeight`.

## Notes
- A missing baseline deliberately fails and is never auto-recorded. A comparison that records its own baseline would pass vacuously on CI, where the file is discarded.
- The size check runs before the update branch, so a clamped or double-density screenshot can never become a baseline. It also means "the window is too small" does not read as "the page changed".
- The thresholds are intentionally loose. The stated reason is that a test that fails on noise gets its baselines re-approved without review.
- Baselines live in a `__snapshots__` folder beside the spec, so deleting the spec deletes its baselines.
- Paths are resolved from `process.cwd()`, which is assumed to be the repo root when started via `npm run`.
- Failure messages point to `npm run test:e2e:visual:update` and an "update-baselines workflow" for re-recording baselines in the pinned image.
