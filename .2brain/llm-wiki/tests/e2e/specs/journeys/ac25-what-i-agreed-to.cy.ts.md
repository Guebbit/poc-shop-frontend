---
source: tests/e2e/specs/journeys/ac25-what-i-agreed-to.cy.ts
source_sha256: aad3df794c16859fdae06478eb4bdbca13f194da23fddcca60c003be1545a87f
context_sha256: 7ade5463ff3232642661110e283b0e3fa18e7c96adafcd6bc981201e469c662a
generated_at: 2026-12-14T13:46:58.411584+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac25-what-i-agreed-to.cy.ts

## Purpose
A Cypress end-to-end journey (AC25, "What I agreed to") that checks the signup form's consent handling. It covers the password strength meter, the refusal to create an account without the terms box ticked, and the terms and analytics choice being recorded with a time and version. It also checks that turning analytics off moves only the analytics date, and that a provider signup stamps the terms without asking about analytics. The file header marks it `requires-module: account`.

## Key elements
- `VISITOR`: the test customer's email and password.
- `Agreement`: the slice of the account record the test reads (`analyticsConsent`, `analyticsConsentAt`, `termsAcceptedAt`, `termsVersion`).
- `agreementOf(device)`: calls `GET /account` as the given device with `requestAsDevice` and returns the body as an `Agreement`.
- Test 1, strength, refusal and records:
  - Types a weak password and expects the meter to read "weak". Then types the real password and expects "strong" or "good".
  - Submits without the terms box and expects the message "You must accept the Terms of Service". It also expects no `POST **/account/signup` request and no `#home-page`.
  - Ticks analytics and terms and submits, then expects `#home-page`.
  - Logs in via `loginDeviceWith` and checks that:
    - `analyticsConsent` is true and `analyticsConsentAt` is within a minute of now.
    - `termsAcceptedAt` and `termsVersion` are strings.
  - On `/en/profile`, unchecks analytics and saves. Then checks that:
    - `analyticsConsent` is false.
    - `analyticsConsentAt` is later than before.
    - `termsAcceptedAt` is unchanged.
- Test 2, provider signup (demo only, via `cy.skipUnlessDemo()`): checks that the terms notice and the `oauth-fake` button show on `/en/login`. It clicks the button, visits the profile page, and checks the `GET /account` response. That response has `termsAcceptedAt` and `termsVersion` set, and `analyticsConsentAt` null or missing.

## Relationships
- `tests/support/e2e/security-steps.ts`: provides `loginDeviceWith(email, password)`, which yields the signed-in `Device`.
- `tests/support/e2e/harness.ts`: provides the `Device` type and `requestAsDevice`, used to read `/account` as another device.
- `scripts/e2e/device-session.ts`: a graph neighbor. The file does not import it directly, so any link goes through the support helpers.

## Notes
- The test reads consent from `GET /account` so it does not need an analytics build. The header says AC12 and VI4 skip on every push without Umami.
- The provider test depends on the `fake` demo double, so it only runs in demo mode.
- The `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Steps are labelled with `cy.step`. The analytics checkbox is checked with `force: true`.
