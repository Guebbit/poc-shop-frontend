---
source: scripts/e2e/browser-launch.ts
source_sha256: 7098fc72d2bf6623f506eb4a38e951ebb53eae60bbc1595f7c30cc31c45ae1b2
context_sha256: f2aa7305a6183b454920afe1bbea729b690f3704122619174153de3ecdf078e6
generated_at: 2026-12-14T09:34:52.464514+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/browser-launch.ts

## Purpose
Holds the pure functions that adjust how a browser is launched for Cypress e2e runs. Cypress keeps only the last `before:browser:launch` handler registered, so all launch tweaks live here and `cypress.config.ts` composes them into that single handler. Two tweaks exist: window size and the pointer a headless Chromium reports.

## Key elements
- `WindowSize` — `{ width, height }` in CSS pixels.
- `LaunchBrowser` — the slice of Cypress' `Browser` that is read (`name`, `family`, `isHeadless`).
- `LaunchOptions` — the slice of `BrowserLaunchOptions` that is written (`args`, `preferences`).
- `windowFor(viewports)` — returns a window with the largest width and the largest height across all viewports. The maxima are independent, so the result may match no single entry.
- `withWindowSize(browser, launchOptions, size)` — headless only. Electron gets `width`/`height` in `preferences`. Chromium family gets a `--window-size=W,H` arg. Other browsers, such as Firefox, and headed runs are returned unchanged.
- `withDesktopPointer(browser, launchOptions)` — for non-Electron Chromium, appends a `--blink-settings=...` arg that sets a fine pointer that can hover (`primaryHoverType=2`, `availableHoverTypes=2`, `primaryPointerType=4`, `availablePointerTypes=4`). Other browsers are returned unchanged.

## Relationships
- `cypress.config.ts` composes these functions in its `before:browser:launch` handler.
- `tests/unit/scripts/e2e/browser-launch.spec.ts` is the unit spec for this module.

## Notes
- Both `with*` functions return new objects and do not mutate the input options. They are generic over `TOptions extends LaunchOptions`, so extra fields on the options are preserved.
- `withWindowSize` exists because a headless window defaults to 1280×720, and Cypress clips viewport-sized screenshots to it. `cypress open` keeps the developer's own window.
- `withDesktopPointer` does not check `isHeadless`. It applies to any non-Electron Chromium launch.
- Known limit: once touch emulation is turned off, Chromium falls back to "no pointer" rather than to these flags. A desktop test that follows a touch test in the same spec therefore runs with no pointer.
