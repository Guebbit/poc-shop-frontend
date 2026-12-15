---
source: tests/e2e/specs/journeys/ac20-the-link-in-my-mail-went-stale.cy.ts
source_sha256: 0fe2f5869f2d3c67ce83e032326d24d23f842e8bb0b1a89bfb88c75733402084
context_sha256: 9948f77ac4417fa50845b086776789aee720e65f0c2c734610b50a2c75a98f99
generated_at: 2026-12-14T13:46:01.889965+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac20-the-link-in-my-mail-went-stale.cy.ts

## Purpose
Cypress end-to-end journey "AC20 · The link in my mail went stale". It checks that mailed links expire or die on use, and that each dead link shows an explanatory message on its own page. It also checks that a fresh request works, and that an admin-invited user can set a password from the setup mail. It needs the `account` and `users` modules. It is demo-only, because time passes by moving the demo backend's clock with `cy.travel`.

## Key elements
- **`describe` / single `it`**: One long scenario split into `cy.step` stages. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again. The test starts with `cy.skipUnlessDemo()`.
- **`PAST_AN_HOUR_MS`** (2 h): moves the clock past the 1 h reset window and inside the 24 h verify window.
- **`PAST_A_DAY_MS`** (23 h more): moves the clock past the verify window.
- **`DOOMED_EMAIL`, `PASSWORD`, `RESET_PASSWORD`, `INVITEE_EMAIL`, `INVITEE_PASSWORD`**: test fixtures.
- **`followAndConfirm(link, submit)`**: visits a mailed link and clicks the page's confirm button.
- **`setPasswordFromLink(password, acceptTerms?)`**: fills both password fields on `#password-reset-confirm-page`. It optionally ticks the Terms checkbox (used for the invite), then submits.
- **`requestReset(email)`**: submits the public `/en/password-reset` form and waits for the "If the account exists" text.

## Journey flow
1. An unverified user requests a verify mail, and a reset mail is requested for `user`. Both links are stored as aliases.
2. A deletion-scheduled restore link is used once (it lands on the login page), then used again and shows `account-restore-error`.
3. After 2 h the reset link shows `password-reset-confirm-error`.
4. After 23 h more, the verify link shows `verify-email-confirm-error`.
5. A fresh verify mail works (the banner disappears and the home page loads). A fresh reset mail works, and signing in with the new password succeeds.
6. An admin creates a user at `/en/users/create` without a password. The invitee follows the `account.setup-request` mail, sets a password with Terms accepted, and signs in.

## Relationships
- `tests/support/e2e/commands.ts`: the spec imports `expectMailTemplate` and `mailedLinkUrl` from it. `expectMailTemplate` asserts a mail's template name, and `mailedLinkUrl` extracts the link from a mail.
- `tests/support/e2e/steps.ts`: the spec imports `signUp`, `signInWith` and `carriesAnotherLink(stale)` from it. The last one is a mail filter that picks a mail whose link differs from the stale one.

## Notes
- The windows come from the backend's `NODE_EMAIL_VERIFY_TTL_MS` (24 h) and `NODE_PASSWORD_RESET_TTL_MS` (1 h). The deletion link's one hour is fixed in code.
- Restoring an account does not sign the user in.
- The invitee's setup page asks for Terms acceptance, which the plain reset page does not.
