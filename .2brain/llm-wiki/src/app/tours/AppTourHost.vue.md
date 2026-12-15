---
source: src/app/tours/AppTourHost.vue
source_sha256: 4367c3d2621dd0f66d07c0a20975bee7993fcd68ee0f3756353b96f3de06877a
context_sha256: 2432c1cab85807e82accd10ae11676fa13e38353152032c575375c1b001dd3e6
generated_at: 2026-12-14T09:53:47.637308+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/tours/AppTourHost.vue

## Purpose
A render-nothing Vue component (it outputs only a hidden `<span>`) that decides when a guided tour opens. It handles two triggers: the welcome tour on a browser's first sign-in, and a `?tour=<id>` query parameter that replays any tour on any route. The "?" button and the account menu request a tour by setting that same parameter.

## Key elements
- `requestedTour()` returns `route.query.tour` as a string, or `undefined` if it is absent or repeated.
- `abilitiesLoaded()` returns true once `session.tenantAbility.rules` is non-empty. Abilities arrive after the viewer, and the nav that holds the tour anchors renders from them.
- `open(tourId)` calls `startTour` and catches failures, such as a driver.js chunk that fails to load. It logs them with `warn('tours', ...)` and resolves to `false` instead of throwing into a watcher.
- Replay watcher:
  - Watches `requestedTour`.
  - If tours are enabled, it first removes `tour` from the query with `router.replace`, so reloads and history stay clean.
  - It then opens the tour only if `isKnownTour(tourId)`. Unknown ids are ignored silently.
- Welcome watcher:
  - Watches the viewer id, `abilitiesLoaded()` and the route name.
  - It opens `WELCOME_TOUR_ID` only when all of these hold:
    - tours are enabled and `TOURS[WELCOME_TOUR_ID].auto` is set;
    - there is a viewer and abilities are loaded;
    - the route is not `SIGN_IN_ROUTE_NAME`;
    - no `?tour=` is pending;
    - `hasSeen(WELCOME_TOUR_ID)` is false.
- Both watchers use `{ immediate: true, flush: 'post' }`, so they run on mount and after the DOM updates.

## Relationships
- `src/infrastructure/utils/logger.ts`: supplies `warn`, which logs a tour that failed to open or replay.
- Imports from other modules:
  - `readToursEnabled` from `runtime-config`, as a feature gate.
  - `useSessionStore` from `session`, for the viewer and abilities.
  - `SIGN_IN_ROUTE_NAME` from `router/navigation`.
  - `isKnownTour`, `TOURS` and `WELCOME_TOUR_ID` from `tours/catalogue`.
  - `useTour` from `tours/use-tour`, which provides `startTour` and `hasSeen`.

## Notes
- The welcome tour waits for the viewer and the abilities, and it is suppressed on the sign-in route. This keeps it from starting before its anchors exist.
- The welcome watcher skips auto-start while a `?tour=` request is pending, so a replay takes precedence.
- The welcome watcher launches `open` with `void` and an ESLint floating-promise suppression. This is safe because `open` catches and logs its own errors.
