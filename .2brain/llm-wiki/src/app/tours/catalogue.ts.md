---
source: src/app/tours/catalogue.ts
source_sha256: b261df6bf972d2b7fe1fe63d08878a4a543602d197b2f55db119a8f2898a398d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:53:59.659047+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/tours/catalogue.ts

## Purpose
The guided-tour catalogue. It defines which tours exist, their versions, and the steps the shell itself owns (the app bar). Module-provided steps are merged with the shell's, and steps that cannot be shown are dropped. All functions are pure. DOM and driver.js interaction is handled elsewhere (see also `docs/understand/tours.md`).

## Key elements
- `WELCOME_TOUR_ID` (`'welcome'`): id of the tour that opens automatically after a first sign-in and from the account menu.
- `catalogueOf(moduleTours)`: returns the module tour definitions plus the shell's `welcome` (`{ version: 1, auto: true }`). Throws an `Error` if a module declares `welcome`.
- `TOURS`: the catalogue for this build, i.e. `catalogueOf(collectModuleTourDefinitions(enabledModules))`.
- `isKnownTour(tourId)`: `Object.hasOwn(TOURS, tourId)`. An unknown `?tour=` value is ignored silently.
- `SHELL_STEPS` (private): the welcome tour's app-bar steps (`nav-main`, `menu-toggle`, `admin-menu`, `user-menu`). Titles and bodies are i18n keys under `tours.*`.
- `ALL_STEPS` (private): `SHELL_STEPS` plus `collectModuleTours(enabledModules)`.
- `tourSelector(target)`: builds the `[data-tour="<target>"]` CSS selector.
- `stepsOfTour(tourId, steps = ALL_STEPS)`: filters to one tour and sorts by `order`. Steps with no `order` go last.
- `visibleSteps(steps, isVisible)`: keeps steps whose anchor is currently visible, according to the supplied predicate.

## Relationships
This file has no graph neighbors. It imports `collectModuleTourDefinitions`, `collectModuleTours` and the types `AppTourDefinition` and `AppTourStep` from `@/kernel/registry`, and `enabledModules` from `@/modules`, to build `TOURS` and `ALL_STEPS` at module load.

## Notes
- Per-role filtering is not done here with role logic. Anchors a role cannot see are never rendered, so `visibleSteps` drops their steps.
- `nav-main` and `menu-toggle` both have `order: 10`, so their relative order depends on sort stability (`toSorted` is stable) and their order in `SHELL_STEPS`.
- `TOURS` and `ALL_STEPS` are computed once at import time, so they reflect the modules enabled at load.
