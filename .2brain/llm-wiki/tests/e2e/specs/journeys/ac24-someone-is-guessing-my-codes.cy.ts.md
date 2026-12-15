---
source: tests/e2e/specs/journeys/ac24-someone-is-guessing-my-codes.cy.ts
source_sha256: 8bb5385328315e7c7fa22e4cf4cdbfc87fe56521d063fbef0245d3517c95edfc
context_sha256: d8355ee833ce23d15bf5b839cf604c57a8ecb0de7c47810f5659b7d96cc8fdf2
generated_at: 2026-12-14T13:46:49.550431+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac24-someone-is-guessing-my-codes.cy.ts

## Purpose
Cypress journey test for AC24, "Someone is guessing my codes". It checks that a login challenge tolerates five wrong two-factor guesses, and that the account tolerates ten across challenges. The tenth sets a 15-minute lock and mails the owner. While the lock holds, even a right code is refused, and a password reset lifts it. The test starts from the seeded `twoFactor` persona (email 2FA armed, backup codes known). It is tagged `requires-module: account`.

## Key elements
- `GUESSES_ALLOWED` (5): wrong guesses one challenge tolerates (`NODE_MFA_CHALLENGE_MAX`).
- `RESET`: the new password the reset sets.
- `LOCKED_SUBJECT`: the phrase expected in the lock mail's subject.
- `watchGuesses()`: sets up `cy.intercept` aliases `@guess` (POST `**/account/login/2fa`) and `@send` (POST `**/account/login/2fa/send`). It is called once, before the first guess.
- `requestCode()`: clicks the challenge's send button and waits for `@send` to return 200. A wrong guess only counts against the account when a real code was sent to compare it with.
- `guessWrong(expectedStatus)`: types `000000` into the challenge, submits, and asserts the status of `@guess`.
- The single `it` walks these steps:
  1. Five wrong guesses return 422, and the sixth returns 429 with the locked-out message.
  2. A new challenge restarts the per-challenge count. Four more wrong guesses return 422, and the tenth overall returns 429. The page names the wait ("Wait").
  3. The lock mail (`account.two-factor-locked`) arrives and its subject contains `LOCKED_SUBJECT`.
  4. Logging in again and submitting a backup code returns 429, and `#home-page` does not appear.
  5. A password reset (`account.reset-request` mail, then `submitReset`) lands on `#login-page`.
  6. The new password and the same backup code sign in, and `#home-page` appears.

## Relationships
- `tests/support/e2e/security-steps.ts`: supplies the flow helpers `loginToChallenge`, `submitLoginForm`, `submitBackupCode`, `requestReset` and `submitReset`.
- `tests/support/e2e/commands.ts`: supplies `byTemplate` and `mailedLinkUrl`, which the test imports to match the lock and reset mails and to extract the reset link.
- `scripts/e2e/mail-filters.ts`: probably backs the `byTemplate` mail matching for the `account.*` templates. The file does not import it directly.

## Notes
- The test uses custom Cypress commands (`cy.restore`, `cy.accountOf`, `cy.step`, `cy.skipUnlessMailbox`, `cy.emailTo`) that are not imported here. It calls `cy.skipUnlessMailbox()`, so it is skipped when no mailbox is available.
- A backup code is used as the "right code" because it can be spent without reading a mailbox. The lock mail is the only step that needs a mailbox read.
- The test does not walk the 15-minute expiry of the lock. The backend's integration test covers it.
- The backup code is not spent while the lock holds. The same code signs in after the reset.
- `beforeEach` visits `/en`, runs `cy.restore()`, and visits `/en` again.
