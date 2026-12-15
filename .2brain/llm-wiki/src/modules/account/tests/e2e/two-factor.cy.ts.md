---
source: src/modules/account/tests/e2e/two-factor.cy.ts
source_sha256: 50c73822b9ec62df01077bc530725cb7ca446e1a8f5f7e2aee911c4130007c88
context_sha256: 963e3c1555ddca73bfe7d599d15811c65b6586decf1fe5272f2f3b4f0a9de4c6
generated_at: 2026-12-14T10:22:23.300760+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/two-factor.cy.ts

## Purpose
Cypress end-to-end suite for the account module's email-based two-factor authentication. It covers enrolling email as a second factor, being challenged on the next login, submitting a mailed code, rejecting a wrong code, regenerating backup codes, and removing the last factor so login goes straight through again.

## Key elements
- `describe('Two-factor authentication')`: the single suite. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Enroll and sign in with a mailed code**: enrolls email, signs out, logs in again and lands on `/login/2fa`. It sends the code, asserts the mail template `account.two-factor-code`, types the mailed code, and checks that the home and profile pages load.
- **Wrong code**: submitting `000000` keeps the user on `#two-factor-challenge-page` and `/login/2fa`.
- **Backup-code regeneration**: enrolls by hand to capture the first backup code. After regenerating, it checks that a fresh set is shown once and that the old code is rejected at the challenge, with an error shown.
- **Remove last factor**: enrolls by hand to capture a backup code, then removes the email factor using that code. It checks that `two-factor-armed` disappears and that the next login skips the challenge.

## Relationships
- `tests/support/e2e/scenario.ts`: provides `seedAccount('user')`, which supplies the email and password used for every login.
- `tests/support/e2e/commands.ts`: provides `expectMailTemplate`, used once to check the login-challenge mail's template.
- `tests/support/e2e/security-steps.ts`: provides `loginToChallenge` and `submitBackupCode`, used in the regeneration case to attempt login with the old backup code.

## Notes
- Every case starts with `cy.skipUnlessMailbox()`. The module header says it skips only a live run that has no Mailpit. `cy.emailTo` reads the demo outbox, or Mailpit when live.
- The file also calls custom Cypress commands that are not imported here (`cy.restore`, `cy.loginAs`, `cy.logout`, `cy.enrollEmailTwoFactor`, `cy.typeMailedTwoFactorCode`, `cy.emailTo`, `cy.skipUnlessMailbox`). Their definitions are not in this file.
- The test callbacks use `function () {}` rather than arrow functions.
- The mail template is deliberately asserted only in the first case, so other code reads don't repeat it.
- The two backup-code cases enroll by hand rather than via `cy.enrollEmailTwoFactor`. That command dismisses the backup-codes screen without exposing the codes, and these cases need one.
- Elements are selected via `data-test` attributes, plus page-id selectors such as `#two-factor-challenge-page`, `#home-page` and `#profile-page`.
