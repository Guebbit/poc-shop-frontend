---
source: tests/unit/app/router/announcer.spec.ts
source_sha256: ecc8102d7eb54f9a66958265539c6a4e4f3f0b7582d86bf07b2092bf574fdf52
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:39:42.762701+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/announcer.spec.ts

## Purpose
Unit tests for `src/app/router/announcer.ts`, the router's accessibility helper. It covers the live-region title announcement and the one-shot "move focus to main content" request. The central behavior under test is the ordering inside `consumeMainFocus`: a pending focus request must survive a missing landmark, because the request is made in `afterEach` while the old page's `<v-main>` is still mounted and the new one hasn't rendered yet.

## Key elements
- **`mountMainLandmark()`**: test helper. It writes `<main data-main-content tabindex="-1">` into `document.body` and returns the element plus a `vi.spyOn(main, 'focus')` spy. The `tabindex="-1"` is needed because a landmark isn't focusable otherwise, so `focus()` would silently do nothing.
- **`beforeEach`**: empties the body, resets `routeAnnouncement.value` to `''`, and calls `consumeMainFocus()` to drain the module-level pending flag so tests don't leak into each other.
- **`announceRouteChange` tests**:
  - The live region is cleared synchronously, and the title is set once the returned promise settles.
  - Announcing the same title twice still mutates the region twice (observed values: `'Products'`, `''`, `'Products'`). This guards against Vue's same-value ref assignment being a no-op, which would leave a screen reader silent on the second of two same-titled pages.
- **`MAIN_CONTENT` test**: the selector matches only the element with the `data-main-content` attribute.
- **`consumeMainFocus` tests**:
  - It returns `false` and doesn't focus anything when no focus was requested.
  - After `requestMainFocus()`, it returns `true` and calls `focus({ preventScroll: true })`, and `document.activeElement` is the landmark. `preventScroll` stops the page from jumping back after the router has restored the scroll position.
  - It is one-shot: a second call returns `false` and `focus` has been called only once.
  - If the landmark isn't in the DOM yet, it returns `false` but keeps the request pending. A later call after the landmark is mounted returns `true` and focuses it once.

## Relationships
Imports `MAIN_CONTENT`, `announceRouteChange`, `consumeMainFocus`, `requestMainFocus`, and `routeAnnouncement` from `@/app/router/announcer`, the only module under test. It has no other graph neighbors.

## Notes
- The pending-focus flag is module state, so tests rely on the `beforeEach` drain. Any new test that calls `requestMainFocus()` without consuming it is covered by that reset.
- The DOM is manipulated directly through `document.body`, so the tests need a DOM-like Vitest environment.
