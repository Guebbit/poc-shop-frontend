---
source: src/app/tours/use-tour.ts
generated_at: 2026-12-14T09:54:14.254054+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/tours/use-tour.ts

## Purpose
The single module that touches driver.js. It exposes a `useTour()` composable whose `startTour(id)` builds a tour's steps (dropping anchors not on screen), translates them, shows them, and records the tour as seen. driver.js and its CSS are loaded via dynamic import on first use, so they stay out of the boot bundle. Further docs: `docs/understand/tours.md`.

## Key elements
- `isAnchorVisible(target)`: true if the `data-tour` anchor exists in the DOM and, where `checkVisibility` is available, is actually painted. In engines without it (older browsers, jsdom), presence in the DOM is enough.
- `ANCHOR_POLL_MS` (100 ms) / `ANCHOR_WAIT_MS` (5000 ms): poll interval and upper bound when waiting for anchors.
- `active` (module-level): the tour currently open or being prepared. Only one tour runs at a time.
- `useTour()`: returns `{ startTour, hasSeen }`, bound to the current `useI18n()` and `useSessionStore()`.
  - `seenKeyOf(tourId)` (internal): builds the seen key from the viewer id, tour id and `TOURS[tourId].version`.
  - `hasSeen(tourId)`: true for a known tour whose current version this account has already seen in this browser.
  - `driveSteps(tourId)` (internal): filters steps to visible anchors and maps them to driver.js `DriveStep`s, with translated title and description.
  - `whenAnchored(tourId)` (internal): polls until at least one step is visible, or resolves with an empty list after the timeout.
  - `startTour(tourId)`: resolves `true` if a tour opened, `false` otherwise.

## Relationships
No graph neighbors are recorded for this file. Its imports (the tour catalogue, the seen-state, runtime-config and session modules under `@/infrastructure/`, `vue-i18n`, and `driver.js`) are used as described under Key elements and Notes, but they are not tracked as dependency-graph links.

## Notes
- `startTour` returns `false` without showing anything when tours are disabled, the id is unknown, another tour is active, or no anchor appears within 5 s (silently dropped).
- `active` is set to a placeholder before anchors are awaited, so a second request in the same tick (for example auto-open plus `?tour=`) is dropped.
- The tour is marked seen when it opens, not when it closes. A reload mid-tour therefore won't bring it back.
- Anchors are polled because a screen's elements appear shortly after its route does (session restore, cart load).
- The progress text passes `'{{current}}'` and `'{{total}}'` as literal arguments to `t('tours.progress', …)`, so driver.js can fill them in itself.
- If loading driver.js or opening the tour fails, `active` is reset and the error is rethrown.
- `active` is only reset on the failure and no-steps paths in this file. A normally opened tour is replaced when the next one starts, and `active?.isActive()` is what tells whether it is still open.
