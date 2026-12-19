---
source: tests/unit/app/main-boot-failure.spec.ts
generated_at: 2026-12-19T12:15:01.172412+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/main-boot-failure.spec.ts

## Purpose
Unit test that checks what a visitor sees when the app fails to boot. `index.html` ships a spinner (`.app-splash`) that the mount normally replaces. If boot dies first, the spinner would spin forever. The test verifies that `main.ts` swaps the spinner for an error message and a reload link.

## Key elements
- **`vi.mock('@/infrastructure/locale-overrides.ts')`**: keeps the real module but makes `mergeRemoteLocales` reject with `Error('boot dependency down')`. This is the first async step of the boot chain, so the rejection reaches the `.catch` at the end of `main.ts`.
- **`logged`**: a spy on `logger.error` from the infrastructure logger module (`@/infrastructure/utils/logger.ts`). It silences the failed boot's error output and records that it ran.
- **`beforeEach`**: calls `vi.resetModules()` and re-imports the logger, so the spy sits on the same logger instance that the fresh `main.ts` import will use.
- **`afterEach`**: restores the spy and clears `document.body`.
- **Test 1, splash replaced**:
  - Sets up `#app` containing `.app-splash`, then imports the app entry (`main.ts`).
  - Uses `vi.waitFor` to expect the splash to be gone.
  - Expects an `.app-boot-failure` element with `role="alert"` and the text "The app could not start. Reload the page".
  - Expects its `<a>` to point at `location.href`.
- **Test 2, app already mounted**: with no splash in the DOM (`<main>the app</main>`), it imports `main.ts` and waits for the error to be logged. It then asserts the page is unchanged and no `.app-boot-failure` element was added.

## Relationships
This file has no graph neighbors. It is a standalone spec that exercises the app entry (`main.ts`) through module imports, with the locale-overrides module partly mocked and the logger spied on.

## Notes
- Each test gets a fresh module registry, because importing `main.ts` runs the boot as a side effect.
- Assertions are asynchronous (`vi.waitFor`) because the failure handler runs after a rejected promise.
