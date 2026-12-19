---
source: src/modules/account/tests/e2e/registration.cy.ts
source_sha256: 2561980248d19aa8908c0385e791446ebbaba2f60d28363b9c48b4d26be35121
context_sha256: 0bb0c8910c1c245af69f409d0a715ae593690fc49f76f0d62c6b091e51a42c5b
generated_at: 2026-12-19T11:12:27.383761+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/registration.cy.ts

## Purpose
Cypress end-to-end test of the account registration flow. It covers signup (which lands the user signed in as `unverified`), logout, spending the emailed verification token as a guest, and proving the password gate works (wrong password refused, right one accepted). It crosses real page reloads so the account must exist server-side.

## Key elements
- `describe('Registration')` with a `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again. This resets state before each test.
- Test 1, "a visitor signs up, spends the emailed token as a guest, and logs in verified":
  - Signs up as `new.customer@example.com` and expects `#home-page` plus `[data-test=verify-banner]`.
  - Calls `cy.logout()`.
  - Fetches the mail with `cy.emailTo`, asserts the `account.verify-request` template, and visits the mailed link.
  - Clicks `[data-test=verify-submit]` and expects "Email address verified".
  - Tries to log in with a wrong password and expects to stay on `/login`. Then logs in with the right password.
  - Visits `/en/profile` and expects no verify banner.
- Test 2, "an unverified account shows the banner until the emailed token is spent":
  - Signs up as `slow.reader@example.com` and expects the banner on Home and on `/en/profile`.
  - Clicks `[data-test=verify-resend]` and expects the button to become disabled, so the client honours the server's cooldown.
  - Spends the mailed token and expects the banner to be gone.
- Both tests call `cy.skipUnlessMailbox()` first.

## Relationships
- Imports `expectMailTemplate` and `mailedLinkUrl` from `tests/support/e2e/commands.ts`.
  - `expectMailTemplate` checks which mail template was sent.
  - `mailedLinkUrl` extracts the real URL from the mail.

## Notes
- The signup terms checkbox is selected with `[data-test=signup-terms-accepted] input[type=checkbox]`. A generic `[type=checkbox]` would also tick the optional `analyticsConsent` box.
- The logout in the middle of test 1 is deliberate. It makes the token-spending half run as a guest, as when the link is opened from a mailbox on another device.
- Signup sets session cookies, so no login step is needed before the verify banner appears.
- The file's comments say `cy.emailTo` reads the demo outbox or, live, Mailpit.
