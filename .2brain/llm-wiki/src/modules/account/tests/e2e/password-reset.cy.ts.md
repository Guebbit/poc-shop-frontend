---
source: src/modules/account/tests/e2e/password-reset.cy.ts
source_sha256: e866aaf8101d4b9a5de1c8325ee8e327dffe50a2a69e145313733795884ace62
context_sha256: 042d87f7c5980c211c21f8d60c06e1ac027158eed1a154a28b9a8639bc1cb45c
generated_at: 2026-12-14T10:21:33.032819+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/password-reset.cy.ts

## Purpose
Cypress end-to-end spec for the forgot-password flow. It reads the reset link from the email actually sent (demo backend outbox, or Mailpit when run live) instead of assuming a URL. That way the test shows the mailed link is the one that works. Success is checked at the login form in both directions: the old password stops working and the new one works.

## Key elements
- **`describe('Password reset')`**: the suite. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Test "the emailed link replaces the forgotten password"**:
  - Calls `cy.skipUnlessMailbox()` first.
  - Requests a reset at `/en/password-reset` for the seeded `user` account and expects the "If the account exists" acknowledgement.
  - Calls `cy.emailTo(...)` to fetch the email and asserts it uses the `account.reset-request` template.
  - Visits the mailed link, enters `Rewritten_Pass1!` in both password fields, and submits. It then expects `#login-page`.
  - Attempts login with the old seeded password and expects to stay on `/login`.
  - Logs in with the new password and expects `#home-page`.
- **Test "a token nobody was sent changes nothing"**:
  - Visits `/en/password-reset/confirm#token=a-token-nobody-issued` and submits a new password.
  - Expects the confirm page to remain and "Password updated successfully" to be absent.
  - Calls `cy.loginAs('user')` and expects `#home-page`, which shows the original password still works.

## Relationships
- **`tests/support/e2e/scenario.ts`**: provides `seedAccount('user')`, which supplies the email and original password used throughout.
- **`tests/support/e2e/commands.ts`**: provides the helpers `expectMailTemplate` and `mailedLinkUrl`, which are imported directly by this file.

## Notes
- The first test depends on a mailbox being available. It is skipped via `cy.skipUnlessMailbox()` otherwise.
- The spec also uses the custom Cypress commands `cy.restore`, `cy.skipUnlessMailbox`, `cy.emailTo` and `cy.loginAs`. They are not defined or imported in this file.
- The acknowledgement text is described as enumeration-safe, the same whether or not the account exists.
- Selectors are page-scoped ids such as `#password-reset-request-page` and `#password-reset-confirm-page`. Inputs are checked with `should('not.be.disabled')` before typing.
