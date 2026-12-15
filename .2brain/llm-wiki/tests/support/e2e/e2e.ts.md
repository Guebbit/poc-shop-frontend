---
source: tests/support/e2e/e2e.ts
source_sha256: eac98d77c7d0c467d560406fb23ef8c712f6f22378d508853015d44f5838bb62
context_sha256: 8d929e7de378bb13dcf172b6829e23f7d3d7ff9b3a2b467bbf236373551bbe2a
generated_at: 2026-12-14T14:26:14.122227+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/e2e.ts

## Purpose
Cypress e2e support entry point. It loads the Cypress plugins and the project's support modules, registers tag filtering, and installs global behavior that every e2e spec runs under: an uncaught-exception filter and a per-test reset in `beforeEach`.

## Key elements
- **Plugin imports**: `cypress-axe` (accessibility checks) and `cypress-real-events` (`cy.realPress()` etc., which send keystrokes through the Chrome DevTools Protocol so Tab moves focus as it does for a real visitor; Cypress' simulated `.type('{tab}')` does not).
- **`registerCypressGrep()`**: from `@cypress/grep`. It enables tag filtering such as `it('…', { tags: '@smoke' }, …)`. The config lives in `cypress.config.ts` under `expose`.
- **Side-effect imports** of `./scenario`, `./commands`, `./fixtures`, `./journey`, `./touch`, `./design-capture` and `./layout-checks`.
- **`Cypress.on('uncaught:exception', …)`**: returns `false`, so the test is not failed, only for errors whose message contains `ResizeObserver loop`. Every other uncaught error still fails the test.
- **Global `beforeEach`**:
  - Runs `cy.clearCookies()`.
  - Sets the cookie `analyticsConsent=denied`.
  - Runs `cy.clearAllSessionStorage()`.

## Relationships
- Acts as the aggregator for its neighbors. `scenario.ts`, `commands.ts`, `fixtures.ts`, `journey.ts`, `touch.ts`, `design-capture.ts` and `layout-checks.ts` are imported only for their side effects (custom commands, fixtures and helpers). They load before the global hooks here are registered.

## Notes
- The ResizeObserver exemption exists because Chromium reports "ResizeObserver loop completed with undelivered notifications" through `window.onerror` when a layout settles over two frames, for example a Vuetify menu opening inside a dialog. The platform treats this as harmless.
- Consent is declined by default so the analytics banner does not shift pages or visual baselines. With Umami configured, the app would otherwise ask on every first visit. A spec that tests consent must clear or override the cookie itself.
- Declining sends `Analytics-Consent: false` on every request.
- The `cypress-real-events` import is what makes keyboard-focus specs such as `keyboard.cy.ts` possible, per the comment in the file.
