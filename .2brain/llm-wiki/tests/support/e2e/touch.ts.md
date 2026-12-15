---
source: tests/support/e2e/touch.ts
source_sha256: cf2a05814883b5d5d7a4dc328999fd4b64e96bb3b44fb4de5064340028362b39
context_sha256: 344686d150aba653188c511e403b545a11cdc40e56ede17f0de563c150b65a6c
generated_at: 2026-12-14T14:30:06.009170+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/touch.ts

## Purpose
Adds touch emulation to Cypress e2e specs as typed custom commands. Headless Chromium has no touch screen, so a phone-sized viewport still lays out for a mouse. This file uses a Chrome DevTools Protocol call (`Emulation.setTouchEmulationEnabled`) to flip `(hover: none)`, `(pointer: coarse)` and `ontouchstart` live, so Vuetify's touch-only CSS applies. `applyViewport` enables it for viewports marked `touch`, so specs rarely call it directly.

## Key elements
- `enableTouch()` – Cypress command. Throws on non-Chromium browsers. Sends `enabled: true, maxTouchPoints: 5`, then asserts `(pointer: coarse)` matches on the top window, because some emulation calls succeed without changing anything.
- `resetTouch()` – Cypress command. A no-op unless this spec enabled touch. Sends `enabled: false` alone and asserts the pointer is no longer coarse.
- `shouldBeTappable()` – Cypress command. Scrolls the subject to the centre, asserts it is visible and (for form controls) not disabled, then hit-tests the centre point with `elementFromPoint`. Fails naming the covering element.
- `tap()` – declared as a Chainable: `shouldBeTappable`, then `realTouch`. Its implementation is outside the visible part of the file.
- `checkTouchReachable(context)` – declared as a Chainable: scans for what a finger cannot reach (hover-revealed controls, data held only in a `title`, tooltips on non-controls). It writes findings to `reports/touch/<spec>.json` and fails on the gated kinds. Its implementation is outside the visible part of the file.
- `collectTouchProbes(win)` – exported. Reads the DOM into `TouchProbe[]` records for the classifier. It covers controls, `[title]` elements and `v-tooltip-` targets, and skips iframes, `abbr` and SVG. Each record has the selector description, effective opacity, visibility, whether it is interactive, clipping, accessible name and similar fields.
- Internal helpers:
  - `sendTouchEmulation`
  - `pointerIsCoarse`
  - `browserLabel`
  - `describeElement`
  - `effectiveOpacity`
  - `isInteractive`
  - `settled`, which waits until an element's box is unchanged for `STABLE_FRAMES` (2) animation frames, retrying up to `SETTLE_ATTEMPTS` (20) times
  - `sameBox`
- Constants: `TOUCH_REPORT_TASK` (`'recordTouchFindings'`), `CONTROL_SELECTOR`, `PROBED_SELECTOR`.
- Module state: `emulating` tracks whether this spec has turned touch on.

## Relationships
- `scripts/e2e/touch-findings.ts` – supplies `classifyTouchProbes`, `gatedFindings` and the `TouchProbe` type. This file produces the probes that the classifier consumes.
- `tests/support/e2e/commands.ts` – supplies `waitForTransitions`.
- `tests/support/e2e/touch-task.ts` – supplies the `TouchRecordRequest` type. `TOUCH_REPORT_TASK` is the name of the `recordTouchFindings` task that this file calls.
- `tests/support/stub.ts` – supplies `asStub`, used to type each command implementation.
- `tests/e2e/specs/touch.cy.ts` – the shell spec. It drives `collectTouchProbes` on a page it has doctored, which is why that function is exported.
- `tests/support/e2e/e2e.ts` and `src/ui/organisms/FormCard.vue` – listed as graph neighbors, but the visible part of this file shows no direct interaction with either.

## Notes
- Emulation leaks into the next test of the same spec, so a root `afterEach` is expected to call `resetTouch`.
- Resetting with `{ enabled: false, maxTouchPoints: 0 }` throws ("Touch points must be between 1 and 16"), so only `enabled: false` is sent.
- `setEmulatedMedia` (hover/pointer) and `setDeviceMetricsOverride` are silent no-ops on the measured browsers (Electron 37, Chromium 154), so they are not used. The post-enable `(pointer: coarse)` check exists to catch this.
- `shouldBeTappable` scrolls the subject to the centre, not the top. A top-aligned element would sit under the sticky app bar and be reported as covered.
- `settled` exists because `realTouch`, unlike Cypress' `.click()`, does not wait for an element to stop animating. A bar that re-flows when a late icon arrives could otherwise send the finger to a neighbour.
- Command failure messages name the Cypress and browser versions through `browserLabel`.
