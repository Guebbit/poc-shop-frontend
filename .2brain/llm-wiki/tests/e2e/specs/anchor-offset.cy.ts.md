---
source: tests/e2e/specs/anchor-offset.cy.ts
source_sha256: 6794497ad5ea10a24078e0f4afdd2ab242904a0e491741b30184860f532f5e99
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:42:17.114946+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/anchor-offset.cy.ts

## Purpose
A Cypress end-to-end spec that checks a hash link scrolls its target to just below the sticky app bar rather than under it. Vue Router would scroll the element to the very top of the viewport unless `scrollBehavior` adds an offset. jsdom has no layout, so this can only be verified in a real browser. The file header marks it `requires-module: none`.

## Key elements
- `TOLERANCE` (2): pixel slack for sub-pixel rounding, not a layout allowance.
- `STILL_FRAMES` (10): number of consecutive animation frames the scroll position must hold before the page counts as settled.
- `describe('an anchor link')` with a `beforeEach` that visits `/en` and then calls `cy.restore()`.
- The test `lands its target just below the app bar`:
  1. Appends a 3000px spacer, an `<h2 id="anchor-probe">` and another 3000px spacer to `#home-page`. The spacers let the page scroll the target all the way to the top.
  2. Triggers navigation with `history.pushState(null, '', '#anchor-probe')` followed by a manually dispatched `popstate` event.
  3. Asserts `scrollY` is greater than 100, so the smooth scroll has started.
  4. Waits, using a `requestAnimationFrame` loop inside a `Cypress.Promise`, until `scrollY` is unchanged for `STILL_FRAMES` frames.
  5. Reads the bottom of the app bar element. It then asserts the probe's top is at least `barBottom - TOLERANCE` and at most `barBottom + 40`.

## Relationships
No graph neighbors. The spec imports no other files and interacts with the running app at `/en` through the DOM and browser history only.

## Notes
- `location.hash = …` is deliberately avoided. The browser would jump to the fragment itself and honour `scroll-padding-top`, so the router's own scroll would never be tested. `pushState` plus a synthetic `popstate` is what the router listens to.
- The test waits for the scroll to settle before asserting, because an assertion run mid-glide could pass by chance.
- The upper bound of 40px below the bar's bottom edge is a hard-coded allowance for "just below".
