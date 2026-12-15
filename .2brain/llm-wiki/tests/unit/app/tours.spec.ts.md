---
source: tests/unit/app/tours.spec.ts
source_sha256: ffd7cb0cc7cac0044b6a269ffb970736807fc30c63464ec066827df527bcdd25
context_sha256: 488960c50e69d6683ab7592564204292e305a0b4b1de2096accda50767224f39
generated_at: 2026-12-14T14:41:13.118146+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/tours.spec.ts

## Purpose
Vitest unit spec for the guided-tour feature. It covers the catalogue's pure step assembly, checks that every tour step contributed by the build names a known tour and has copy in both English and Italian, and runs `useTour` against a real driver.js popover in jsdom (opens, records the tour as seen, restores focus, passes axe).

## Key elements
- `step(tour, id, order?)`: builds an `AppTourStep` with throwaway title/body copy.
- `lookup(dictionary, key)`: walks a dotted i18n key through a nested object, returning `undefined` if any part is missing.
- `Page`: test component rendering three `data-tour` anchors: `nav-main`, `user-menu`, and a `display: none` `admin-menu`.
- `closeWithEscape()`: dispatches an Escape `keyup` on `document` and waits for `.driver-popover` to disappear.
- `mountTour()`: mounts a host component that exposes `useTour()` and renders `Page`, attached to `document.body` with the `i18n` plugin.
- Test groups:
  - `stepsOfTour`: filters to the named tour, sorts by `order`, puts unordered steps last, and returns `[]` for an unknown tour.
  - `visibleSteps`: drops steps whose anchor isn't visible.
  - `catalogueOf`: adds the shell's `welcome` tour (`{ version: 1, auto: true }`) and throws if a module declares `welcome`.
  - "what the build contributes": module tours name known tours, every module step has copy in `en` and `it`, the shell's `tours` keys match across both locales, and only `welcome` is `auto`.
  - `isAnchorVisible`: false for a missing anchor, true for a mounted one.
  - `useTour`: starting `welcome` opens the popover, shows "Find your way", marks the tour seen (in the composable and via `hasSeenTour(tourSeenKey(...))`), and has no axe violations. Esc closes it and returns focus to the trigger. An unknown tour resolves `false`.

## Relationships
- `tests/support/unit/axe.ts`: provides `axeViolations()`, which the first `useTour` test calls on the open popover and expects to return `[]`.

## Notes
- `beforeEach` installs a fresh Pinia, clears the `toursSeen` localStorage key, and loads the `en` locale. `afterEach` empties `document.body`.
- Tests that open a popover close it with Esc and unmount the wrapper, so no popover leaks between tests.
- The seen-state test sets `session.viewer` to `acc-1` first, because the seen key is built from the account id, tour id and tour version.
- The shell-copy test only checks steps whose title starts with `tours.`. Module steps are checked against their own module dictionaries in the preceding test.
