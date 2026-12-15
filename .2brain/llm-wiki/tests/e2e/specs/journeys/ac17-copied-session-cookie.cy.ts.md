---
source: tests/e2e/specs/journeys/ac17-copied-session-cookie.cy.ts
source_sha256: 34ad85064848e0667ba637eba86d282c47eb5b4ea69357d9a6352923a456a1ed
context_sha256: 7ade5463ff3232642661110e283b0e3fa18e7c96adafcd6bc981201e469c662a
generated_at: 2026-12-14T13:45:17.500508+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac17-copied-session-cookie.cy.ts

## Purpose
Cypress journey spec for "AC17 · Someone copied my session cookie". It checks two security properties. First, in `jwt` mode, a refresh cookie replayed after the rotation grace window is refused (401) and every session of the account is revoked, including the victim's open tab. Second, in both session modes, logging out kills the session on the server, so a cookie copied before logout refreshes nothing. The spec is tagged `// requires-module: account`.

## Key elements
- `PAST_GRACE_MS` (11 000 ms): a time jump longer than the backend's 10 s rotation grace window (`NODE_TOKEN_ROTATION_GRACE_MS`).
- `thiefWith(cookieValue)`: reads `apiUrl` and `sessionMode` through `cy.env` and builds a `Device` that holds only `__Host-session=<value>`, with an empty token. The mode is `cookie` or `jwt`.
- `refreshCookieValue()`: asserts that the `__Host-session` cookie exists and yields its value.
- `loginRememberingMe()`: logs in as `cy.accountOf('user')` through `/en/login` with the "remember me" checkbox ticked, then waits for `#home-page`.
- Test 1 (`jwt` only, a `function` so `this.skip()` works):
  - Copy the cookie, then reload so `POST **/account/refresh` returns 200 and the cookie changes.
  - Call `letTimePass(PAST_GRACE_MS)`, then replay the old copy with `refreshDevice`. It expects a 401.
  - Visit `/en/profile` and expect a redirect to `/login` with `#login-page` present.
- Test 2 (both modes): copy the cookie, call `cy.logout()`, then replay the copy with `refreshDevice`. It expects a 401.
- `beforeEach` visits `/en` and calls `cy.restore()`.

## Relationships
- `tests/support/e2e/harness.ts` supplies `refreshDevice`, `skipUnlessSessionMode` and the `Device` type. `refreshDevice` is the thief's request, sent from Node with only the copied cookie. `skipUnlessSessionMode` skips test 1 outside `jwt` mode.
- `tests/support/e2e/security-steps.ts` supplies `letTimePass`. The header says it moves the demo backend's clock, or really waits on the live profile, so the grace window passes.
- `scripts/e2e/device-session.ts` is a graph neighbor, but the file doesn't import it. It may support the `Device` and `refreshDevice` machinery, though this file doesn't show that.

## Notes
- The header explains that a `cookie` session id never rotates, so the reuse-detection test applies only to `jwt` mode.
- The live profile adds a cross-origin cookie between the app (`E2E_APP_PORT`) and the backend (`E2E_LIVE_BACKEND_PORT`).
- The spec also depends on custom commands (`cy.step`, `cy.accountOf`, `cy.restore`, `cy.logout`) defined elsewhere.
