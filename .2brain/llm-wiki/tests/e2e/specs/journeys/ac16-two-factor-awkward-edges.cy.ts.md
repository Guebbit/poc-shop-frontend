---
source: tests/e2e/specs/journeys/ac16-two-factor-awkward-edges.cy.ts
source_sha256: 4147400e443d417934aa67323e81e1436b845ba9a116c433b525b6f4d1e96426
context_sha256: d9f2d809bdd6ea8e5b8eeb40a8a3b1f08691766ccc53a1e3872b3fc90a2d1930
generated_at: 2026-12-14T13:45:10.220284+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac16-two-factor-awkward-edges.cy.ts

## Purpose
A Cypress end-to-end journey (AC16) covering the awkward edges of two-factor authentication. These are the cases the happy path skips: an unverified account can't arm email 2FA, an armed email has no Replace, the login challenge has guess and resend limits, an expired challenge can't be submitted, and a step-up on an email-2FA account mails itself a code. The file is tagged `// requires-module: account` and needs a mailbox. It does not cover an email-only user turning 2FA off without spending a backup code. The header says that waits on a contract change (JB17).

## Key elements
- **Constants**: `EMAIL` and `PASSWORD` for the test customer. `PAST_RESEND_COOLDOWN_MS` (31 s), `GUESSES_ALLOWED` (5), `PAST_SENSITIVE_MS` (1,000,000 ms, past the 900 s sensitive window) and `PAST_CHALLENGE_MS` (11 min, past the challenge's 10-minute life).
- **`armEmailFromPanel(mintsBackupCodes)`**: adds email 2FA from the profile panel, types the mailed code and confirms. If the account has no backup codes yet, it dismisses the newly shown set.
- **`verifyAndArmEmail()`**: logs out, opens the mailed verification link and confirms it. It then signs in again, visits `/en/profile` and calls `armEmailFromPanel(true)`.
- **`watchGuesses()`**: registers a single `cy.intercept` for `POST **/account/login/2fa` aliased `guess`.
- **`guess(expectedStatus)`**: types `000000`, submits, and waits on `@guess` for the expected status.
- **`expectChangeNoticeMailed(address)`**: checks for a mail with template `account.two-factor-changed`. It skips the check when `liveProfile` is true, because an SMTP inbox doesn't record the template.
- **Test 1**:
  - A new, unverified customer sees `two-factor-unavailable` and no add-email button.
  - After verifying and arming, there is no Replace button, only Remove.
  - At login, the resend button disables with a countdown after a code is sent.
  - Five wrong guesses return 422 and the sixth returns 429. The page then shows a locked-out state with only a back-to-login button.
  - On a fresh challenge, the browser clock is advanced past the challenge's life. Submit is then disabled and back-to-login is still offered.
  - The account then logs in with a mailed code and disables all 2FA by mailing itself a code from the prompt.
  - Finally it checks the change notice was mailed.
- **Test 2**: runs on demo only. It makes a fresh-login window lapse with `cy.travel`, then starts an address change. The reauth dialog's "Email me a code" button is disabled until the password is entered. The mailed code plus the password completes the change, and a pending-email notice shows the new address.

## Relationships
- **`tests/support/e2e/steps.ts`**: supplies `signUp` and `signInWith`.
- **`tests/support/e2e/commands.ts`**: supplies `mailedLinkUrl`, which extracts the verification link from a mail.
- **`tests/support/e2e/security-steps.ts`**: supplies `dismissBackupCodes`, `letTimePass` and `submitLoginForm`.

## Notes
- The file also calls custom Cypress commands (`cy.emailTo`, `cy.typeMailedTwoFactorCode`, `cy.skipUnlessMailbox`, `cy.skipUnlessDemo`, `cy.restore`, `cy.travel`, `cy.step`, `cy.logout`). They are not imported here, so they are defined elsewhere.
- Register the `guess` intercept once, in `watchGuesses`. Re-registering it per guess made `cy.wait('@guess')` pick an earlier completed request, so the sixth guess read the fifth's 422 instead of its own 429.
- The expiry step moves the browser's clock with `cy.clock(Date.now(), ['Date'])`, because the countdown reads the browser clock. `Date.now()` is read inside `cy.then` so it is evaluated when the step runs, not when the test is queued. The clock is restored before the later real sign-ins.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Test 2 needs both a mailbox and demo mode.
