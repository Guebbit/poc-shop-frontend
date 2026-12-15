---
source: tests/e2e/specs/consent.cy.ts
source_sha256: d02d0b58536922a10c2a3998bca31cf20adb617154f52e4103988e4dbadc8dde
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:42:32.253132+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/consent.cy.ts

## Purpose
Cypress end-to-end spec for the analytics consent banner. It checks that Umami's tracker script doesn't load before the visitor consents, stays out after a decline, and that the footer's "Privacy choices" link lets a visitor reverse an earlier choice. It only applies to builds where Umami is configured. Otherwise the banner never appears and every test skips itself.

## Key elements
- `TRACKER`: the selector `script[data-website-id]`. It matches the tag Umami's loader injects, identified by an attribute only that tag sets.
- `beforeEach`:
  - Clears cookies, visits `/en`, and waits for `#home-page`. The global hook answers "denied" for every spec, so this clearing makes the visitor a first-timer.
  - Calls `this.skip()` if `[data-test=analytics-consent-banner]` isn't in the DOM. This is why the callback is a `function` and not an arrow.
- Tests:
  - **Asks first:** the banner is visible and no tracker exists.
  - **Accept:** clicking `analytics-consent-accept` removes the banner and the tracker appears.
  - **Decline:** clicking `analytics-consent-decline` and then reloading leaves the banner and tracker both absent.
  - **Withdraw:**
    - After Accept, clicking `privacy-choices-link` shows the banner again.
    - Declining then sets `localStorage['umami.disabled']` to `'1'`.
    - After a reload, no tracker is present.

## Relationships
No graph neighbors. The spec relies on `data-test` hooks (`analytics-consent-banner`, `analytics-consent-accept`, `analytics-consent-decline`, `privacy-choices-link`) and the `#home-page` element in the app under test. It also relies on a global Cypress hook, defined elsewhere, that sets consent to "denied" by default.

## Notes
- The header comment `// requires-module: none` declares that the spec needs no module.
- The skip check runs in `beforeEach`, so builds without Umami report skipped tests and not failures.
- The "withdraw" test checks Umami's own opt-out flag (`umami.disabled`) in localStorage, not a consent cookie.
