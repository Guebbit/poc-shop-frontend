---
source: tests/support/e2e/security-steps.ts
source_sha256: 16165a6218142487f233aa28790a6b68eac511f5146a61ce87a06984a0f5ae6e
context_sha256: d6b9bc5c864f677542e19371c132170341ed2dcac5b18d4d712f9a4a1ee776de
generated_at: 2026-12-14T14:29:00.144019+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/security-steps.ts

## Purpose
Shared Cypress step helpers for the account-security journeys (AC1, AC13, AC16, AC17 per the header comment, though more journeys import it). They cover the login form, the 2FA challenge, the backup-codes screen, password reset, and TOTP enrolment. They are plain functions over `cy` and hold no state of their own, like `steps.ts`.

## Key elements
- `submitLoginForm(email, password)` – visits `/en/login`, fills and submits the form without asserting the outcome (a wrong password, a 2FA challenge or a session are all valid).
- `loginToChallenge(account)` – calls `submitLoginForm`, then asserts `#two-factor-challenge-page` exists.
- `submitBackupCode(code)` – on the challenge page, switches to the backup-code field and submits one code.
- `revealedBackupCodes()` – yields the trimmed codes listed on the one-time reveal screen.
- `dismissBackupCodes()` – confirms "saved", continues, and asserts the reveal screen is gone.
- `loginDeviceWith(email, password)` – runs the `deviceLogin` Cypress task with `apiUrl` from the Cypress env, yielding a `Device`. It is for accounts whose password the seed doesn't know.
- `letTimePass(ms)` – on a non-live profile jumps the demo backend's clock by `ms`. On the live profile (`liveProfile === true`) it waits `ms` in real time.
- `requestReset(address)` – requests a reset link from `/en/password-reset` and asserts the "If the account exists" acknowledgement.
- `submitReset(password)` – fills both password fields on the reset-confirm page and submits.
- `secretOnScreen()` – extracts the base32 TOTP secret (regex `[2-7A-Z]{16,}`) from the enrolment dialog and asserts it was found.
- `confirmEnrolment(code)` – types a code into the enrolment dialog and confirms.
- `enrolAuthenticatorApp()` – on `/en/profile`, adds TOTP, reads the secret, confirms with `totpCodeFor(secret, 0)`, dismisses the backup codes, asserts the "armed" state, and yields the secret.

## Relationships
- Imports `totpCodeFor` and the `Device` type from `./harness`.
- `loginDeviceWith` returns a `Device` produced by the `deviceLogin` task. Its doc says the result feeds `refreshDevice` and `requestAsDevice`, and the task presumably lives in `scripts/e2e/device-session.ts`.
- The journey specs under `tests/e2e/specs/journeys/` (ac1, ac2, ac13, ac16, ac17, ac21, ac22, ac24, ac25, at7, cu16, in2, op19) and `src/modules/account/tests/e2e/two-factor.cy.ts` are the consumers.

## Notes
- `submitLoginForm` deliberately makes no assertion. Use `loginToChallenge` when a 2FA challenge is expected.
- Dismissing the backup codes is irreversible: the codes are gone afterwards, so read them with `revealedBackupCodes()` first.
- `enrolAuthenticatorApp` ends the account's other sessions and keeps the current tab. Staff roles grant nothing until an authenticator is armed.
- `letTimePass` is only for windows of a few seconds that both profiles support. Longer jumps need `cy.travel` directly and are demo-only.
- URLs are hard-coded to the `/en/` locale.
