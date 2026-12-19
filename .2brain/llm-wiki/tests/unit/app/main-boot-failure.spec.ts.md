---
source: tests/unit/app/main-boot-failure.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:39:01.850171+00:00
=======
source_sha256: a5eddf3cd74f4dda64b05283615b259cdb2e78e43b55d3aa049e935801221649
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T06:33:42.983099+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/main-boot-failure.spec.ts

## Purpose
<<<<<<< HEAD
Unit test for the failure path of app boot. `index.html` ships a spinner (`.app-splash`) that a successful mount replaces. If boot fails first, the spinner would spin forever. This spec checks that `main.ts` swaps it for an error message and a reload link.

## Key elements
- **`vi.mock('@/infrastructure/locale-overrides.ts')`**: keeps the real module but makes `mergeRemoteLocales` reject with `Error('boot dependency down')`. This is the first async step of the boot chain, so the rejection reaches the final `.catch` in `main.ts`.
- **`logged`**: a `MockInstance` spying on `logger.error` (imported from the `@/infrastructure/utils/logger.ts` module) with a no-op implementation. It silences the output and records that the failure was logged.
- **`beforeEach`**: calls `vi.resetModules()`, then re-imports the logger and installs the spy. The spy has to be on the same logger instance that the freshly imported `main.ts` uses.
- **`afterEach`**: restores the spy and empties `document.body`.
- **Test 1, splash replaced**: with `#app` containing `.app-splash`, importing `@/main.ts` should lead to:
  - `.app-splash` removed;
  - an `.app-boot-failure` element with `role="alert"` and text `The app could not start. Reload the page`;
  - an `<a>` inside it whose `href` equals `location.href`.
- **Test 2, page left alone**: when the splash is already gone (the app mounted), the DOM stays untouched. `<main>` keeps its text and no `.app-boot-failure` appears. The test waits for `logger.error` to be called before asserting.

## Relationships
This file has no dependency-graph neighbors. It loads the code under test (`main.ts`), a mocked locale module and the logger only through `@/` import paths and module mocking.

## Notes
- `main.ts` is imported inside each test, after `vi.resetModules()`. Its boot runs as an import side effect, so every case gets a fresh boot.
- Assertions use `vi.waitFor` because the failure handling is asynchronous.
- The second test treats a missing `.app-splash` as the sign that the app mounted, so the failure handler must not touch the page.
=======
Unit tests for the failure path of `src/main.ts`. `index.html` ships a spinner (`.app-splash`) that a successful mount normally replaces. If the boot fails first, the spinner would spin forever. These tests check that `main.ts` swaps the spinner for an error message and a reload link. They also check that `main.ts` leaves the page alone when the app has already mounted.

## Key elements
- **`vi.mock('@/infrastructure/locale-overrides.ts')`**: keeps the real module but makes `mergeRemoteLocales` reject with `Error('boot dependency down')`. This is the first async step of the boot chain, so the rejection reaches the `.catch` at the end of `main.ts`.
- **`logged`**: a spy on `logger.error` from `src/infrastructure/utils/logger.ts`. It silences the failed boot's error output and records that it ran.
- **`beforeEach`**: calls `vi.resetModules()` so each case gets a fresh module registry. It then re-imports the logger and installs the spy. `main.ts` is imported later, so it logs through the same logger instance the spy is on.
- **`afterEach`**: restores the spy and clears `document.body`.
- **Test "replaces the splash with a message and a link that reloads the page"**: sets up `#app` containing `.app-splash`, then imports `main.ts` and waits with `vi.waitFor`. It expects:
  - `.app-splash` is gone.
  - `.app-boot-failure` exists with `role="alert"`.
  - Its text is `The app could not start. Reload the page`.
  - Its `<a>` has an `href` equal to `location.href`.
- **Test "leaves the page alone when the splash is already gone"**: sets up `#app` with `<main>the app</main>` and no splash. It waits for the logger spy to be called. It then expects the `<main>` content to be unchanged and no `.app-boot-failure` element.

## Relationships
The file has no graph neighbors, so it has no tracked dependency-graph interactions. It imports and mocks modules through the `@/` alias, but none of them are listed as graph neighbors.

## Notes
- `main.ts` is imported inside each test, after `vi.resetModules()`, so its boot runs once per case.
- The tests return promises and use `vi.waitFor` because the failure handling is asynchronous.
- It relies on a DOM environment (`document`, `location`).
>>>>>>> core
