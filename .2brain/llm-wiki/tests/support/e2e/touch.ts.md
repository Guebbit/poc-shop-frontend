---
source: tests/support/e2e/touch.ts
source_sha256: cf2a05814883b5d5d7a4dc328999fd4b64e96bb3b44fb4de5064340028362b39
context_sha256: 344686d150aba653188c511e403b545a11cdc40e56ede17f0de563c150b65a6c
generated_at: 2026-12-19T12:11:23.550671+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/touch.ts

## Purpose
Touch emulation for Cypress specs, exposed as typed custom commands. Headless Chromium has no touch screen, so a phone-sized viewport still lays out for a mouse. This file uses a Chrome DevTools Protocol call (`Emulation.setTouchEmulationEnabled`) so the page reports `(hover: none)`, `(pointer: coarse)` and `ontouchstart`, and Vuetify's touch-only CSS applies. It also provides tap helpers and a scan for UI a finger cannot reach. `applyViewport` enables it for viewports marked `touch`, so specs rarely call it directly.

## Key elements
- `enableTouch()` sends the CDP command with `enabled: true, maxTouchPoints: 5`. It throws on non-Chromium browsers. It then asserts `(pointer: coarse)` matches on the top window, because some emulation calls succeed and change nothing.
- `resetTouch()` is a no-op unless this spec enabled touch. Otherwise it sends `{ enabled: false }` and asserts the pointer is no longer coarse.
- `shouldBeTappable()` is a child command. It scrolls the subject to the centre, asserts it is visible and, for form controls, not disabled. It then hit-tests the centre point with `elementFromPoint` and fails naming the covering element.
- `tap()` is declared as `shouldBeTappable` followed by `realTouch`. Its implementation is past the visible part of the file.
- `checkTouchReachable(context)` scans the page for hover-only controls, data held only in a `title`, and tooltips on non-controls. It records every finding to `reports/touch/<spec>.json` and fails on the gated kinds.
- `collectTouchProbes(win)` is exported. It turns the page's controls, `[title]` elements and tooltip targets into `TouchProbe` records for the classifier. Each record holds the selector, interactivity, effective opacity, visibility, clipping, accessible name and similar fields. It skips `iframe`, `abbr` and SVG content.
- `settled(subject)` waits until an element's box is unchanged for `STABLE_FRAMES` (2) animation frames, with up to `SETTLE_ATTEMPTS` (20) re-measures. This is because `realTouch` doesn't wait for animations the way `.click()` does.
- Module constants and state:
  - `TOUCH_REPORT_TASK` is `'recordTouchFindings'`.
  - `CONTROL_SELECTOR` and `PROBED_SELECTOR` define what the scan reads.
  - `emulating` is a module-level flag.
- Helpers: `sendTouchEmulation`, `pointerIsCoarse`, `browserLabel`, `describeElement`, `effectiveOpacity`, `isInteractive` and `sameBox`.
- The file declares the new commands on `Cypress.Chainable` through a global namespace augmentation.

## Relationships
- `scripts/e2e/touch-findings.ts`: supplies `classifyTouchProbes`, `gatedFindings` and the `TouchProbe` type. This file collects probes, and that module classifies them and decides which findings fail the test.
- `tests/support/e2e/touch-task.ts`: supplies the `TouchRecordRequest` type for the report task named `recordTouchFindings`.
- `tests/support/e2e/commands.ts`: supplies `waitForTransitions`.
- `tests/support/stub.ts`: supplies `asStub`, which wraps each command implementation when it is registered.
- `tests/support/e2e/e2e.ts`: a graph neighbour. The header comment says a root `afterEach` resets touch, so the reset hook is presumably wired up there. The visible part of this file doesn't show how.
- `tests/e2e/specs/touch.cy.ts`: a spec neighbour. The `collectTouchProbes` doc comment says it is exported so the shell spec can run it on a doctored page.
- `src/ui/organisms/FormCard.vue`: a neighbour in the graph. The visible part of this file doesn't show how the two interact.

## Notes
- Emulation leaks into the next test of the same spec, so a root `afterEach` must reset it.
- `{ enabled: false, maxTouchPoints: 0 }` throws, so reset sends `enabled: false` only.
- `setEmulatedMedia` for hover/pointer and `setDeviceMetricsOverride` are silent no-ops on the measured browsers (Electron 37 and Chromium 154). This file doesn't use them.
- `shouldBeTappable` centres the element rather than top-aligning it. A top-aligned element would sit under the sticky app bar and correctly be reported as covered.
- Failures include `browserLabel()` (the Cypress, browser and version strings), so a silent no-op in a newer Cypress is easy to place.
