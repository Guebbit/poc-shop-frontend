---
source: tests/e2e/specs/journeys/ac26-prove-it-by-mail.cy.ts
source_sha256: 745cd07bf1fb11c2cfc32830751578a48a2fdc4e4c7f00d4c1d2474ce158b2fb
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:47:11.523663+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac26-prove-it-by-mail.cy.ts

## Purpose
A Cypress end-to-end journey (AC26) showing that a provider (OAuth) account, which has no password, can prove ownership by a code mailed to its address before arming an authenticator app. It covers the re-auth dialog's "send code" button with its cooldown, the refusal of a wrong code, and the success path once the mailed code is entered. The action it guards is adding a TOTP authenticator, which `requireFreshAuth('critical')` protects. The checkout version of the same re-auth is covered by AC15.

## Key elements
- `PAST_CRITICAL_MS` (400,000 ms): how far the demo backend's clock moves. It is past the 300 s critical window and inside the 600 s access-token life, so the user stays signed in but needs fresh auth.
- `PROVIDER_EMAIL` (`oauth.demo@example.com`): the pre-verified address the fake OAuth provider returns. It is the address the mailed code is read from.
- A single `describe` / `it` runs the whole journey. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The steps of the `it`, in order:
  1. Sign in with the fake provider (`[data-test=oauth-fake]`).
  2. Call `cy.travel(PAST_CRITICAL_MS)`, open `/en/profile`, and click `two-factor-add-totp`. Assert that the `totp/setup` request returns 401 and that `reauth-dialog` appears.
  3. Assert there is no password field, that the code field is visible, and that submit is disabled.
  4. Click send, then assert the `email/send` request returns 200, the "sent" notice is visible, and the send button is disabled (cooldown).
  5. Type `000000`, submit, and assert the field message exists and doesn't mention "password". The dialog stays open.
  6. Call `cy.typeMailedTwoFactorCode` to enter the real mailed code and submit. Assert `POST /account/reauth` returns 200 and `two-factor-enroll` exists.

## Relationships
No graph neighbors. The file has no imports and does not interact with other files in the dependency graph. At runtime it relies on the app's `data-test` selectors and the backend endpoints `/account/2fa/methods/totp/setup`, `/account/reauth/methods/email/send` and `/account/reauth`.

## Notes
- The file is marked `// requires-module: account`.
- It is demo only. `cy.skipUnlessDemo()` skips it elsewhere, because the fake OAuth provider and the movable backend clock exist only in the demo.
- Time is simulated by moving the demo backend's clock with `cy.travel`, not by waiting.
- The wrong-code check requires the message to be about the code, not the password, because the account has no password.
- The cooldown assertion only checks that the send button is disabled after sending. It does not check the cooldown's length.
