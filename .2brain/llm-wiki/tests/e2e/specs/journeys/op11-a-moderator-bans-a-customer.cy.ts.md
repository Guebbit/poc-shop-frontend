---
source: tests/e2e/specs/journeys/op11-a-moderator-bans-a-customer.cy.ts
source_sha256: c957c8b95f0bde79e4682bd3e98e23530b3144af71dd27e19153eb54001f089e
context_sha256: bad4e72431e22a76019b2e8f6716a7ce98306932ab12224c80a22234724585fd
generated_at: 2026-12-14T14:10:45.254171+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op11-a-moderator-bans-a-customer.cy.ts

## Purpose
A Cypress end-to-end journey (tagged `@smoke`, requires the `account` and `users` modules) covering OP11: a moderator bans a customer through the "manage access" dialog. It verifies that the ban takes effect immediately, including on a device where the customer was already signed in, and that a fresh login is refused. It also verifies that reactivating the account lets the customer back in.

## Key elements
- `setAccessActive(userId, active)`: visits `/en/users/:id` and intercepts the POST to `/users/:id/activate` (or the `de`-prefixed variant matched by the `(de)?activate$` regex) as `saveAccess`. It opens `user-manage-access`, checks or unchecks `user-access-active`, clicks continue, then confirms. It asserts the save returns 200.
- `submitCustomerLogin()`: reads the seeded `user` account via `cy.accountOf`, fills the `/en/login` form with its email and password, and submits.
- `describe('OP11 · A moderator bans a customer')`: `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again. The single test runs these steps:
  1. The customer signs in on another device via `loginDevice('user')`, and `GET /account` returns 200.
  2. The moderator logs in with `cy.loginAs('moderator')` and bans the account.
  3. The device's next `GET /account` returns 401.
  4. After logout, a fresh customer login shows `login-error` and stays on `/login`.
  5. The moderator logs in through the UI, including the authenticator challenge, and reactivates the account.
  6. The customer can log in again and `user-menu` appears.
  7. `/en/profile` shows exactly one `session-item`, so the ban left no ghost session.

## Relationships
- `tests/support/e2e/harness.ts`: provides `loginDevice`, a server-side login that simulates the customer's other device. It also provides `requestAsDevice`, which sends API requests as that device and is used to check the 200 and 401 responses.
- `tests/support/e2e/login-challenge.ts`: provides `answerChallengePage`, which completes the moderator's authenticator (TOTP) challenge using the account's `totpSecret`.

## Notes
- The page's own session is the moderator's. The customer's session lives only on the server-side device, so the "already signed in" check never touches the browser.
- The ban is expected to apply on the next request, with no token expiry wait, because the backend reads the account on every request.
- The moderator's second login goes through the UI form and needs a TOTP answer. The first moderator login uses `cy.loginAs`.
- The checkbox is toggled with `{ force: true }` on the inner `input`.
- The custom Cypress commands used (`cy.restore`, `cy.accountInRole`, `cy.accountOf`, `cy.loginAs`, `cy.logout`, `cy.step`) are not defined in this file.
