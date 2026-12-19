---
source: src/modules/account/tests/e2e/profile.cy.ts
source_sha256: e4b65abdef80d447544614c28b56d63461fb7a065f636eeaa1e82e6c1d36f990
context_sha256: f25b3aae89976f15db2730a805212530bf45639ed1c29160c198f1422c1b018b
<<<<<<< HEAD
generated_at: 2026-12-14T10:21:55.378628+00:00
=======
generated_at: 2026-12-19T06:14:35.438819+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/profile.cy.ts

## Purpose
<<<<<<< HEAD
Cypress end-to-end specs for the self-service account surface (`/en/profile`): access control, the about/permissions panels, language preference, password change, session listing/revocation, email verification and change, and account deletion. They run against the real API in its demo profile, so the backend's own invariants (a `current` session flag, an email change parked as `pendingEmail`) are what the page is checked against. The specs verify that the page honours those invariants, not the backend rules themselves.

## Key elements
- **`Profile access`**: a guest visiting `/en/profile` lands on `#login-page` with a `continue=` param. A made-up verify-email token is refused (the confirm route is public, so the token is the credential) and the visitor stays on `#verify-email-confirm-page`.
- **`loginFromAnotherDevice`**: local helper that calls `loginDevice('user')` and asserts a token string came back. It creates a second real session server-side, so the page's own refresh cookie and its `current` session stay untouched.
- **`Profile about and permissions`**: a customer sees the account creation date (a 4-digit year) and the permissions panel. An `editor` sees `Note` permission rows and no `permissions-platform` group.
- **`Profile self-service`**: a `beforeEach` that restores state, runs `loginAs('user')` and opens `/en/profile`. It contains these nested groups:
  - **language preference**: saving Italian switches the URL to `/it/` and the UI text, and survives `logout` followed by `loginAs`. The login URL is matched with `/\/it(\/|$)/` because Home is `/it` with nothing after it.
  - **password change**: a successful change through the current-password flow, using `seedAccount('user').password` and a new password that satisfies `usersPasswordSchema`. A wrong current password shows an inline `password-change-error` carrying the API's message (not "Unprocessable Entity") and the session survives.
  - **sessions**: two live sessions with exactly one flagged current, and revoking the non-current one leaves one.
  - **email verification**: a verified seed account shows no `verify-banner`. An email change shows a `pending-email-notice` naming the new address and leaves the account verified. When `skipUnlessMailbox()` allows it, a mailed link (checked with `expectMailTemplate(..., 'account.verify-request')`, opened with `mailedLinkUrl`) swaps the pending address in. All sessions are then revoked, so the test signs in again with the new address.
  - **account deletion**: with a mailbox, deleting the account locks it at once. The visitor lands on `#home-page` with a "locked and will be erased on" message, and the emailed link restores it. The visible content is cut off partway through this test.

## Relationships
- `tests/support/e2e/scenario.ts`: provides `seedAccount`, used to get the demo user's email and password.
- `tests/support/e2e/harness.ts`: provides `loginDevice`, used for the second-device session.
- `tests/support/e2e/commands.ts`: provides `byTemplate`, `expectMailTemplate` and `mailedLinkUrl` for reading the mail outbox. It presumably also defines the custom `cy.*` commands used here (`restore`, `loginAs`, `logout`, `emailTo`, `skipUnlessMailbox`), though only the imports are visible.
- `scripts/e2e/mail-filters.ts`: not imported directly. It is a graph neighbor, presumably tied to the mail-outbox lookups.

## Notes
- Mail-dependent tests call `cy.skipUnlessMailbox()` first, so they skip when no mailbox is available.
- Email-change confirmation ends every session, in the same way a password change does, so the test proves success with a fresh login using the new address.
- Tests wait for hydration the way a person would, for example by asserting the email field has the seed value or the input is not disabled before typing.
- Specs use `data-test` attributes and element ids (`#profile-page`, `#login-page`) as selectors.
- Comments in the file say the happy-path guest token verification and the "unverified account shows the banner until the token is spent" flow live in a sibling `registration.cy.ts`, so they are deliberately not duplicated here.
- `byTemplate` is imported, but no use of it is visible in the shown portion.
=======
Cypress end-to-end specs for the self-service account page (`/en/profile`): access control, the about/permissions panels, language preference, password change, sessions, email change and verification, and account deletion. The specs run against the real API in its demo profile. They check that the page honours the backend's invariants (a `current` session flag, an email change parked as `pendingEmail`). They do not test the backend's rules themselves.

## Key elements
- **`Profile access`**
  - A guest visiting `/profile` lands on `#login-page` with a `continue=` query parameter.
  - A made-up token at `/en/verify-email/confirm#token=...` is refused. The page stays on `#verify-email-confirm-page` and no success text appears.
- **`loginFromAnotherDevice`** is a local helper. It calls `loginDevice('user')` and asserts a second session token exists, so the page's own refresh cookie and current session are left alone.
- **`Profile about and permissions`**
  - A customer sees the account creation date (a four-digit year) and the permissions panel.
  - The `editor` role gets a `permission-row` for subject `Note` and no `permissions-platform` group.
- **`Profile self-service`** logs in as `user` and opens `#profile-page` before each test. Its nested groups are:
  - **Language preference:** choosing Italian switches the URL to `/it/` and the UI text. After logout and a new login, the URL matches `/it(/|$)`, which shows the choice is stored on the record.
  - **Password change:** a valid change shows "Password changed". A wrong current password shows the API's own message inline in `password-change-error`, not "Unprocessable Entity", and the user stays on the profile.
  - **Sessions:** after a second login, the list has 2 items and exactly one `session-current`. Revoking the non-current item leaves 1.
  - **Email verification:**
    - A verified seed account shows no `verify-banner`.
    - An email change shows `pending-email-notice` with the new address and still no banner.
    - A mailbox-gated test reads the mailed link, checks that the template is `account.verify-request`, and confirms the change. It then expects "Email address changed" and a fresh login with the new address and the old password.
  - **Account deletion:** a mailbox-gated test confirms the dialog and lands on `#home-page` with the "Your account is locked and will be erased on" message. It then reads the email sent to the seed account's address. The content provided cuts off during this test.

## Relationships
- `tests/support/e2e/scenario.ts` supplies `seedAccount(...)`, which gives the seeded `user` account's email and password.
- `tests/support/e2e/harness.ts` supplies `loginDevice`, the server-side second login used for the sessions tests.
- `tests/support/e2e/commands.ts` supplies `expectMailTemplate` and `mailedLinkUrl`, and also `byTemplate`, which is imported but not used in the visible portion. The custom `cy.*` commands used here (`restore`, `loginAs`, `logout`, `skipUnlessMailbox`, `emailTo`) are presumably registered there or in the support setup.
- `scripts/e2e/mail-filters.ts` is a graph neighbour, but the visible content does not use it directly. It is likely related to mailbox lookup.

## Notes
- Mailbox-dependent tests call `cy.skipUnlessMailbox()` first, so they are skipped when no mailbox is available.
- The tests wait for hydration the way a user would. They check that the input is not disabled, or that the email field shows the seed value, before typing.
- Test passwords must satisfy `usersPasswordSchema`. The submit button is not disabled for an invalid form but reveals errors instead.
- Changing the email address revokes all sessions on the backend, so the test signs in again with the new address.
- Changing the email does not unverify the account. The new address stays in `pendingEmail` until a token confirms it.
- Comments say the happy-path email token flow, and the "unverified account shows the banner until the emailed token is spent" case, live in a separate `registration.cy.ts` spec.
- Tests rely on the `data-test` attributes and the page ids `#profile-page`, `#login-page` and `#home-page`.
>>>>>>> core
