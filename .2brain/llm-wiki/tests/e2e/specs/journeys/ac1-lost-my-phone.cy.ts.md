---
source: tests/e2e/specs/journeys/ac1-lost-my-phone.cy.ts
source_sha256: 90d1f2daaba7cc8be7f916cf81f78b8fe264faa33f2428861c0939c85f1bf3f0
context_sha256: d8355ee833ce23d15bf5b839cf604c57a8ecb0de7c47810f5659b7d96cc8fdf2
generated_at: 2026-12-14T13:43:43.748037+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac1-lost-my-phone.cy.ts

## Purpose
A Cypress end-to-end journey ("AC1 · I lost my phone") for a customer who can't reach their second factor and signs in with backup codes. It checks that each backup code works exactly once, and that regenerating the set invalidates every old code, whether used or unused, while the new codes sign in. It starts from the seeded `twoFactor` persona, which already has email 2FA armed and five known backup codes, so no mail is read for login. It runs on both profiles and is tagged `// requires-module: account`.

## Key elements
- `PAST_SENSITIVE_MS` (1,000,000): time jump past the 900 s sensitive re-auth window. It is used to trigger re-auth when changing the email address.
- `PAST_CRITICAL_MS` (400,000): time jump past the 300 s critical window. It is used to trigger re-auth when deleting the account.
- `Persona` interface: shape of the account yielded by `cy.accountOf` (`email`, `password`, optional `backupCodes`).
- `codesOf(account)`: asserts the persona has at least four backup codes and returns them.
- The single `it` test, which runs these steps in order:
  1. Log in to the 2FA challenge, then sign in with the first code.
  2. Reusing that code is refused, and the user stays on the challenge page.
  3. A second code still works.
  4. On `/en/profile`, regenerate the codes, proving it with a third old code.
  5. Read the fresh codes. None may match the old ones.
  6. An old, never-used fourth code is rejected.
  7. A fresh code signs in.
  8. On the demo backend only (skipped when `liveProfile === true`), the test advances the clock. It then checks that the email change triggers a re-auth dialog asking for the password plus an OTP, and that an unused backup code completes it. It checks that the old address receives an `account.email-change-notice` mail. It then checks that account deletion asks for a code too, and cancels.

## Relationships
- `tests/support/e2e/commands.ts`: provides `byTemplate`, which matches the email-change notice mail.
- `tests/support/e2e/security-steps.ts`: provides the helpers `loginToChallenge`, `submitBackupCode`, `revealedBackupCodes` and `dismissBackupCodes`, which drive the 2FA challenge and backup-code UI.
- `scripts/e2e/mail-filters.ts`: no direct use is visible in this file. It is presumably related through the mail-matching used by `byTemplate`.

## Notes
- The clock-dependent re-auth section only runs on the demo backend, because the clock only moves there. Live runs stop after the new-code sign-in.
- That section also needs at least two fresh codes. One is used for sign-in and one for the step-up.
- `beforeEach` visits `/en` and then resets to the seeded state.
