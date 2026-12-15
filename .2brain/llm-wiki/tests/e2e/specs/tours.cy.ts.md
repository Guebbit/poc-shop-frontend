---
source: tests/e2e/specs/tours.cy.ts
source_sha256: cca4e9d222ef1203ced9ae8154ea53803b1f2d68299c57b8f09287d7671083e6
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:23:55.652061+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/tours.cy.ts

## Purpose
Cypress end-to-end spec for the guided tours (driver.js popovers). It checks that the welcome tour opens automatically the first time an account is seen on a browser, can be skipped, stays closed afterwards, and can be reopened from the account menu. It also checks that a page tour opens from the `?tour=` query parameter and that the parameter is removed from the URL.

## Key elements
- `POPOVER` – selector `.driver-popover`, the element every tour step renders in.
- `POPOVER_CLOSE` – selector `.driver-popover-close-btn`, the × button on the popover.
- `visitWithTours(path)` – calls `cy.visit` with an `onBeforeLoad` hook that sets `__APP_CONFIG.TOURS_ENABLED = 'true'` on the window, so tours are on for that visit.
- `describe('Guided tours')`, with a `beforeEach` that visits `/en`, restores state, visits `/en` again, then logs in as `user`. Its tests:
  - **Welcome tour**: the popover is visible on first load. After the close button is clicked, a later tours-enabled load shows no popover.
  - **Reopen from menu**: after closing the welcome tour, clicking `[data-test=user-menu]` then `[role=menu] [data-test=show-tour]` shows the popover again.
  - **Page tour from `?tour=`**: with a product added to the cart, loading `/en/cart?tour=checkout` shows the popover and `tour=` is no longer in `location.search`.
  - **Unknown tour id**: `/en?tour=nonsense` shows no popover and `tour=` is removed from the URL.

## Relationships
No graph neighbors; the file has no imports and is self-contained. The first line, `// requires-module: account, cart, products`, declares the modules it depends on.

## Notes
- Every other spec runs with tours off, because a `window:before:load` hook injects `TOURS_ENABLED: 'false'`. This spec turns them back on per visit via `onBeforeLoad`, which Cypress runs after that hook.
- Sign-in happens with tours off. The tour is then requested by loading a page with tours on, which is the same state as an account returning from another browser.
- The page-tour and unknown-id tests close the welcome tour first, so that only the tour under test is active.
- The checkout tour test adds a product to the cart first, so the checkout page has the elements the tour anchors to.
