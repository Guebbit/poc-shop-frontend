---
source: tests/e2e/specs/journeys/ac2-authenticator-app.cy.ts
source_sha256: 1410a79175a6613d02efaed8910efe96c7b15b0bd9e2d2472fa9ef2ec241ca41
context_sha256: 72c3f663b8ee6e2b7c39ecad0d51d5c2a1f5c94ec1db0f0c1036d19597b847f0
generated_at: 2026-12-14T13:45:47.360795+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac2-authenticator-app.cy.ts

## Purpose
Cypress end-to-end journey "AC2 · An authenticator app" for TOTP two-factor authentication. It covers the full customer lifecycle: enrol from the on-screen secret, sign in with a code, replace the authenticator using a backup code (the lost-phone route), and turn 2FA off. The file is tagged `// requires-module: account` and runs on both profiles. Only the mail case needs a mailbox.

## Key elements
- `ONE_STEP_MS` (31,000 ms): a wait longer than one TOTP step, so the next code is genuinely newer than the last one used.
- `signInWithCode(account, code)`: local helper. It calls `loginToChallenge`, types the code into the challenge input and submits.
- Test 1, the full journey:
  - Enrols with a wrong code, which is refused, then with the right code.
  - Checks that the backup codes are visible, copyable and downloadable.
  - Checks that arming 2FA ends the other device's session (401) and keeps the current tab.
  - Checks that login refuses a wrong code and accepts a right one.
  - Replaces the authenticator with a backup code, gets a fresh secret, and confirms the old secret's code is refused while the new one works.
  - Waits one real TOTP step, disables 2FA with a code from the new authenticator, and confirms the next login asks for no code.
- Test 2: starts a replace, proves it with a backup code, then cancels. It confirms the old authenticator still signs in, because nothing was disarmed.
- Test 3: signs in with a backup code, then asserts the owner is mailed `account.two-factor-backup-code-used` mentioning "Backup codes left: 9." It starts with `cy.skipUnlessMailbox()`.

## Relationships
- `tests/support/e2e/security-steps.ts`: supplies the UI steps `confirmEnrolment`, `dismissBackupCodes`, `loginToChallenge`, `revealedBackupCodes`, `secretOnScreen`, `submitBackupCode` and `submitLoginForm`.
- `tests/support/e2e/harness.ts`: supplies `loginDevice` and `refreshDevice`, which model the second device, and `totpCodeFor(secret, stepOffset)`, which computes the code an app would show.
- `tests/support/e2e/commands.ts`: supplies `byTemplate`, a mail matcher.
- `scripts/e2e/mail-message.ts`: supplies `mailMentions`, which matches text in the mail body.
- `scripts/e2e/mail-filters.ts`: not imported directly. It is a graph neighbour, and no interaction is visible in this file.

## Notes
- Codes are computed in Cypress' Node process with the same `otplib` the backend verifies with.
- The backend accepts each TOTP step only once, with one step of drift either way. Later codes are therefore minted a step ahead (offsets 0, 1 and 2). One real `cy.wait(ONE_STEP_MS)` makes the last code fresh, and it carries an eslint-disable for `no-unnecessary-waiting`.
- The mail assertion matches on body text rather than `lines`, because an inbox's `lines` holds only the code and the link.
- Each test starts with `cy.visit('/en')` and `cy.restore()`.
