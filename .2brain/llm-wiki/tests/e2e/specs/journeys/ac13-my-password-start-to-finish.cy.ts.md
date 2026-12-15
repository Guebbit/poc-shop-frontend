---
source: tests/e2e/specs/journeys/ac13-my-password-start-to-finish.cy.ts
source_sha256: 46dd64812df00d58a2782731d7a88758c788b82400a0e2388b720fa5259eb427
context_sha256: 5ceeecef796d73aa81a5a6bfd2bbcedc074940c7d8003c50c1d6a9a81ee30d56
generated_at: 2026-12-14T13:44:20.543764+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac13-my-password-start-to-finish.cy.ts

## Purpose
Cypress journey spec for AC13, "My password, start to finish". It covers changing a password from the profile page and recovering it through the mailed reset link, including the failure paths: breached-password warnings, a wrong current password, a wrong login, other devices being signed out, single-use reset links, and a non-revealing response for unknown addresses. The spec is tagged `// requires-module: account` and needs a mailbox, either the demo outbox or live Mailpit.

## Key elements
- `BREACHED` (`Password1!`): a password on the backend's bundled breach list that still passes the composition rules.
- `CHANGED` and `RESET`: the fresh passwords used for the profile change and for the reset.
- `submitPasswordChange(current, next)`: clears and fills the profile's current, new and confirm password fields, then clicks `submit-password-change`.
- `expectResetNoticeMailed(address)`: asserts the `account.reset-confirm` notice was mailed. It returns early when the `liveProfile` env value is `true`, because an SMTP inbox doesn't record templates.
- `firstResetLink`: module-level variable holding the first reset link. The later reset mail is told apart from the first by this link.
- Test 1, "a change and a reset each replace the password and sign the other devices out", is one long flow in `cy.step` stages:
  - Sign in on this tab and on a second device (`loginDevice`).
  - Breached new password: a warning appears, then the submit is refused under the new-password field with a "data breach" message.
  - Wrong current password: refused with "The current password is incorrect."
  - Valid change: the "password changed" mail arrives, the other device's refresh returns 401, and this tab stays signed in.
  - Old password fails to log in and the new one works.
  - Reset request: the link is mailed, the reset page warns about a breached password, and submitting one is refused without burning the link. A good password then replaces it, the notice is mailed, and the tablet is signed out (401).
  - Reusing the same link changes nothing.
  - A reset link opened in a tab that is still signed in works and signs that tab out.
  - A reset request for an unknown address gets the same acknowledgement.
- Test 2: the signup form shows `password-breach-warning` for a breached password as it is typed.

## Relationships
- `tests/support/e2e/harness.ts`: provides `loginDevice` (the second device) and `refreshDevice` (its refresh status, where 401 means signed out).
- `tests/support/e2e/security-steps.ts`: provides `loginDeviceWith`, `requestReset`, `submitLoginForm` and `submitReset`, the reusable login and reset form steps.
- `tests/support/e2e/steps.ts`: provides `carriesAnotherLink`, used to pick the second reset mail out of the same inbox.
- `tests/support/e2e/commands.ts`: provides `byTemplate`, `expectMailTemplate` and `mailedLinkUrl` for finding and reading mails.
- `scripts/e2e/mail-filters.ts`: not imported here, so nothing visible shows how this spec uses it.

## Notes
- The password-changed notice is checked before any reset is requested. `reset-confirm` has the same subject, and the live inbox starts empty, so the order keeps the two mails distinguishable.
- Template-based assertions only run against the demo outbox. Live runs skip the `account.reset-confirm` check.
- The spec calls `POST {apiUrl}/account/password/reset` directly to request a reset while the tab is signed in.
