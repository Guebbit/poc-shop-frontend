---
source: src/modules/account/tests/e2e/registration.cy.ts
generated_at: 2026-12-14T10:22:10.429723+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/registration.cy.ts

## Purpose
Cypress end-to-end spec for the account registration flow. It covers sign-up (which lands the user signed in as `unverified`), spending the emailed verification token as a guest, and proving the password gate is real on login. The arc deliberately crosses page reloads, so the account has to actually exist server-side.

## Key elements
- **`describe('Registration')`** with a `beforeEach` that visits `/en`, runs `cy.restore()`, then visits `/en` again.
- **Test 1: "a visitor signs up, spends the emailed token as a guest, and logs in verified"**
  - Signs up as `new.customer@example.com`. It checks only the required terms box via `[data-test=signup-terms-accepted] input[type=checkbox]`, because an optional `analyticsConsent` checkbox shares the form.
  - Asserts the user lands on `#home-page` with `[data-test=verify-banner]` showing.
  - Calls `cy.logout()` so the emailed link is opened as a guest.
  - Reads the email with `cy.emailTo(...)`, checks the template is `account.verify-request`, and visits `mailedLinkUrl(email)`.
  - Clicks `[data-test=verify-submit]` and expects "Email address verified".
  - On `/en/login`, a wrong password keeps the user on `#login-page`. The correct password leaves `/login`.
  - On `/en/profile`, the banner is gone.
- **Test 2: "an unverified account shows the banner until the emailed token is spent"**
  - Signs up as `slow.reader@example.com`. The banner shows on Home and on `/en/profile` without any login step.
  - Clicking `[data-test=verify-resend]` leaves the button disabled, so the UI honours the server's cooldown instead of triggering a 429.
  - Spends the emailed token, then confirms the banner no longer exists on the profile page.

## Relationships
- Imports `expectMailTemplate` and `mailedLinkUrl` from `tests/support/e2e/commands.ts`. `expectMailTemplate` asserts the email's template (`account.verify-request`), and `mailedLinkUrl` extracts the actual mailed URL from the email.

## Notes
- The spec also calls custom Cypress commands (`cy.restore`, `cy.skipUnlessMailbox`, `cy.logout`, `cy.emailTo`) that are not defined in this file. `cy.emailTo` reads the demo outbox or, in live mode, Mailpit.
- Both tests call `cy.skipUnlessMailbox()`, so they are skipped when no mailbox is available.
- Tests use `function ()` callbacks rather than arrow functions for the `it` bodies.
- Test 1 logs out in the middle on purpose, because a real verification link is opened from a mailbox that may be on a different device.
- Selectors are a mix of `data-test` attributes, page-id selectors (`#home-page`, `#login-page`, `#profile-page`, `#signup-page`) and generic `[type=email]` / `[type=password]` inputs.
