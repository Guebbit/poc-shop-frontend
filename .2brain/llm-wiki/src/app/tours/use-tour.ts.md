---
source: src/app/tours/use-tour.ts
generated_at: 2026-12-19T11:00:36.745701+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/tours/use-tour.ts

## Purpose
This file is the only place that touches driver.js. `startTour(id)` builds a tour's steps and drops any whose anchors aren't on screen. It translates the steps, shows them, and records the tour as seen. Finishing, skipping and pressing Esc all count as seen. driver.js and its CSS load on first use through dynamic `import()`, so they stay out of the boot bundle.

## Key elements
- **`isAnchorVisible(target)`** (exported): looks up the `data-tour` selector in the DOM. It uses `checkVisibility()` when the engine has it, so `display: none` ancestors count as absent. Where `checkVisibility` is missing (older engines, jsdom), being in the DOM is enough.
- **`ANCHOR_POLL_MS` (100) / `ANCHOR_WAIT_MS` (5000)**: how often, and for how long, a tour polls for its anchors.
- **`active`** (module-level): the tour currently open or being prepared. It enforces one tour at a time.
- **`useTour()`** (exported composable): binds to `useI18n` and the session store, and returns `{ startTour, hasSeen }`.
  - `seenKeyOf(tourId)`: builds the key from `session.viewer?.id`, the tour id and the tour's `version`.
  - `hasSeen(tourId)`: true only for a known tour whose seen key is already stored.
  - `driveSteps(tourId)`: filters steps with `visibleSteps(..., isAnchorVisible)` and maps them to driver.js `{ element, popover: { title, description } }`, translating titles and bodies with `t`.
  - `whenAnchored(tourId)`: polls `driveSteps` every 100 ms. It resolves as soon as at least one step is visible, or with an empty array after 5 s.
  - `startTour(tourId)`: returns `Promise<boolean>`, which is whether a tour opened.

## Relationships
This file has no neighbors in the dependency graph, so there are no documented interactions with other files in the wiki. It does import a tour catalogue, seen-state helpers, runtime config, the session store, `vue-i18n` and `driver.js`, but those are not graph neighbors and are not described here.

## Notes
- `startTour` resolves `false` without showing anything when tours are disabled, the id is unknown, another tour is active or pending, or no anchor appears within 5 s. In the last case the tour is dropped silently.
- `active` is set to a placeholder (`isActive: () => true`) while waiting for anchors. A second request in the same tick, such as the auto-open plus `?tour=`, is therefore dropped. It is replaced by the real driver instance once the tour opens. It is cleared when no steps are found or when an error occurs.
- The tour is marked seen when it opens, not when it closes. A reload mid-tour therefore won't bring it straight back.
- Anchors are polled because a screen's anchors appear shortly after its route does, for example after the session restores or the cart loads.
- The progress message passes `'{{current}}'` and `'{{total}}'` as literal arguments. driver.js fills in the real values itself.
- Errors from loading driver.js or opening the tour are re-thrown after `active` is reset. `startTour` can therefore reject.
- `active` is module-level state shared across all `useTour()` callers.
