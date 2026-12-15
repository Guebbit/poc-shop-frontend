---
source: tests/unit/app/main-boot-failure.spec.ts
generated_at: 2026-12-14T14:39:01.850171+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/main-boot-failure.spec.ts

## Purpose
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
