---
source: src/modules/account/tests/e2e/profile.cy.ts
source_sha256: e4b65abdef80d447544614c28b56d63461fb7a065f636eeaa1e82e6c1d36f990
context_sha256: f25b3aae89976f15db2730a805212530bf45639ed1c29160c198f1422c1b018b
generated_at: 2026-12-19T11:12:16.684154+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/profile.cy.ts

## Purpose
Cypress end-to-end specs for the self-service account page (`/en/profile`). They run against the real API in its demo profile. The specs check that the page honours backend invariants: a `current` session flag, and an email change parked as `pendingEmail`. They don't re-test the backend's own rules.

## Key elements
- **`Profile access`**
  - A guest visiting `/en/profile` lands on `#login-page` with a `continue=` target remembered.
  - A made-up verify token on `/en/verify-email/confirm#token=...` is refused. The page stays put and no success message appears.
- **`loginFromAnotherDevice`**: a helper that calls `loginDevice('user')` and asserts a second session token exists. It makes the second login server-side, so the page's own refresh cookie and its "current" session are untouched.
- **`Profile about and permissions`**
  - A customer sees a creation date containing a four-digit year, plus the permissions block.
  - The `editor` role lists `Note` permission rows and has no `permissions-platform` group.
- **`Profile self-service`**: its `beforeEach` restores state, logs in as `user` and opens the profile page. It has these sub-suites:
  - **language preference**: saving Italian switches the URL to `/it/` and the UI text. After logout and a new login, the user lands on an `/it` URL, so the language is stored on the record.
  - **password change**
    - A correct current password plus a valid new one shows "Password changed".
    - A wrong current password shows the API's own message inline in `password-change-error` (not "Unprocessable Entity"). The user stays on the profile page and is not logged out.
  - **sessions**
    - The list shows 2 items, with exactly one flagged current.
    - Revoking the non-current session leaves 1 item.
  - **email verification**
    - A verified seed account has no `verify-banner`.
    - An email change shows `pending-email-notice` with the new address and no banner.
    - Confirming the mailed link swaps the pending address into the live one. It is skipped without a mailbox, and it ends by logging in with the new address.
  - **account deletion**: the visible portion shows a lock-and-restore flow. It confirms deletion, lands on `#home-page`, shows "Your account is locked and will be erased on", then reads the emailed message. The rest of the file is not shown.

## Relationships
- `tests/support/e2e/scenario.ts`: provides `seedAccount(...)`, which supplies the demo user's email and password.
- `tests/support/e2e/harness.ts`: provides `loginDevice`, used to create the second session.
- `tests/support/e2e/commands.ts`: provides `byTemplate`, `expectMailTemplate` and `mailedLinkUrl`. The file imports all three, but the visible code uses only `expectMailTemplate` and `mailedLinkUrl`.
- `scripts/e2e/mail-filters.ts`: a graph neighbour, but it isn't referenced in the visible code.

## Notes
- The mail-dependent specs call `cy.skipUnlessMailbox()` and are skipped when no mailbox is available.
- The password-change and email-change specs mutate the seed account, so they rely on `cy.restore()` in each `beforeEach` to reset state.
- The specs wait for hydration the way a person would, by asserting `not.be.disabled` or the record's email value before typing.
- A changed email revokes every session, so the spec proves the change by signing in again with the new address.
- The password-change fixture must satisfy `usersPasswordSchema`, because submit reveals errors rather than being disabled.
- The token-verification happy path and the "unverified account shows the banner until the token is spent" flow are noted in comments as living in `registration.cy.ts`, not here.
