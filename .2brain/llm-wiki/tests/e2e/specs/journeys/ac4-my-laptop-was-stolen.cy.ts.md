---
source: tests/e2e/specs/journeys/ac4-my-laptop-was-stolen.cy.ts
source_sha256: 5645136b79585222c726838f6011b3c67942b415f956d6f93e606f7d9c4a406d
context_sha256: 5674bf93be168d45eabc78afb8bb056938dca1e2d28fc0deeaf859c431d04319
generated_at: 2026-12-14T13:47:39.721199+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac4-my-laptop-was-stolen.cy.ts

## Purpose
Cypress end-to-end journey (AC4, "My laptop was stolen") covering the account module (`// requires-module: account`). It checks that "log out everywhere" or revoking a session cuts off other devices and the stolen tab. Cypress only controls one browser, so the page acts as one device and a second device is simulated through harness helpers that do a real login and keep their own refresh cookie.

## Key elements
- **`describe('AC4 · My laptop was stolen')`**: a `beforeEach` visits `/en` and calls `cy.restore()`. It contains three tests.
- **Test 1, "logging out everywhere from this tab ends the other device"**:
  - Logs in on the page and on a second device with `loginDevice('user')`.
  - Opens `/en/profile` and expects 2 session items and 1 `session-current`.
  - Checks that `refreshDevice` returns 200.
  - Clicks `sessions-logout-everywhere` and confirms in the dialog.
  - Expects the login link to appear.
  - Checks that `refreshDevice` now returns 401.
  - Checks that visiting `/en/profile` redirects to `/login`.
- **Test 2, "the stolen device is cut at once and cannot renew its session"**:
  - The page is the stolen laptop. The owner's device calls `requestAsDevice(owner, 'DELETE', '/account/sessions')` and expects 204.
  - The tab then navigates via `cy.navigateViaMenu('account', '/en/profile')`.
  - Behavior depends on the `sessionMode` env value:
    - In `jwt` mode it waits for `POST **/account/refresh` (aliased `@refresh`) and expects 401.
    - Otherwise it waits for `#login-page` and then asserts the `__Host-session` cookie is gone.
  - Finally it expects the "Your session has expired" message, the login page, a URL containing `/login` and `continue`, and no `user-menu`.
- **Test 3, "revoking the current session logs this tab out cleanly"**:
  - Clicks `session-revoke` inside the `session-item` that contains `session-current`.
  - Expects the login link, no `__Host-session` cookie, and a redirect to login when visiting `/en/profile`.

## Relationships
- Imports `loginDevice`, `refreshDevice` and `requestAsDevice` from `tests/support/e2e/harness.ts`. These simulate the second device: a real login, a refresh using that device's cookie, and an arbitrary authenticated request as that device.

## Notes
- The stolen tab's access token is cut immediately through the session epoch. The next request returns 401, and in `jwt` mode so does its refresh.
- The `cookie` mode has nothing to renew, so the test skips the refresh-wait branch. It waits for the login page first because `cy.getCookie` reads once and does not retry.
- Selectors use `data-test` attributes, and paths are hard-coded under `/en`.
