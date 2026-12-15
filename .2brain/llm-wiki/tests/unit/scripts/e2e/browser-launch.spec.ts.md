---
source: tests/unit/scripts/e2e/browser-launch.spec.ts
source_sha256: 5a703fc477370b5e415785584409e391ec499a3f71a5757de63d0dd6aea531a4
context_sha256: 83aa7aa5bc0f36a3d93772e7e20138cc4adbf6f6c75efeeb806c94cf181a9cf2
generated_at: 2026-12-14T14:58:43.933051+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/browser-launch.spec.ts

## Purpose
Vitest unit tests for `scripts/e2e/browser-launch.ts`, which decides the browser window size and pointer settings given to every headless e2e run. The tests pin how the window is derived from a viewport matrix and when launch options are modified or left untouched.

## Key elements
- **`windowFor` tests**: the window takes its width from one entry and its height from another (max width and max height across the matrix). A single-entry matrix returns that entry. For the real `VIEWPORTS` matrix, the result is `{ width: 1280, height: 844 }` (the desktop width and the phone height).
- **`withWindowSize` tests**:
  - Headless Electron: width and height are merged into `preferences`, and `args` are unchanged.
  - Headless non-Electron Chromium: appends `--window-size=1280,844` to `args`.
  - Headed runs and Firefox: the original options object is returned unchanged (checked with `toBe`).
- **`withDesktopPointer` tests**:
  - Non-Electron Chromium: appends a `--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4` arg, which gives a hovering, fine pointer.
  - Electron and Firefox: the options are returned unchanged, because Electron already reports a mouse.
- **Fixtures**: `SIZE` (`1280x844`) and `EMPTY` (`args: ['--existing']`, `preferences: { keep: true }`), used to check that existing args and preferences are preserved.

## Relationships
- Imports `windowFor`, `withDesktopPointer`, and `withWindowSize` from `scripts/e2e/browser-launch.ts`, the module under test.
- Imports `VIEWPORTS` from `scripts/e2e/viewports.ts` and uses it to check that `windowFor` yields the size that covers the whole layout matrix.

## Notes
- The browser descriptor passed in each test has `name`, `family`, and `isHeadless`. Behavior branches on these: Electron vs. other Chromium, headless vs. headed, and Firefox.
- "Unchanged" is asserted by reference identity (`toBe(EMPTY)`), not by deep equality.
- The `VIEWPORTS` test depends on the real viewport data, so changing those values will break it by design.
