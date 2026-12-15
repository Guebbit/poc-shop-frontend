---
source: tests/e2e/specs/journeys/at7-staff-accounts.cy.ts
source_sha256: 4b611ca105811e779a392bd2df5d484ad12c389049269597d056e5cd40143aa3
context_sha256: d9f2d809bdd6ea8e5b8eeb40a8a3b1f08691766ccc53a1e3872b3fc90a2d1930
generated_at: 2026-12-14T13:52:29.556891+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at7-staff-accounts.cy.ts

## Purpose
Cypress journey "AT7 · Staff accounts". It covers the full lifecycle of a staff account. The admin creates a `manager` with a role and language but no password. The new user gets a setup mail in their language, sets a password from the mailed link, and signs in to a manager-only menu. The admin then edits phone, website and avatar, and runs into the stale-record guard. The file header declares `requires-module: account, users, webhooks`.

## Key elements
- `STAFF`: the new staff member's email, username and the password the mailed link sets.
- `ITALIAN_SETUP_SUBJECT`: the expected Italian subject, `Configura il tuo account`.
- `EDITED`: the phone and website values typed into the edit form.
- **Test 1, "a created staff member is mailed a setup link…"**
  - Skips unless a mailbox is available (`cy.skipUnlessMailbox()`).
  - Logs in as `admin`, creates the user at `/en/users/create` (role `manager`, locale `italian`), and asserts the form has no password field.
  - Reads the mail with `cy.emailTo`, checks the template `account.setup-request` and the Italian subject, then logs out and visits the mailed link.
  - On the reset-confirm page it sets the password and ticks the unticked Terms checkbox.
  - Signs in through the form, sees the staff-enrollment banner and no admin menu, enrols an authenticator app, and reloads.
  - Asserts the admin menu links lead to `/webhooks/subscriptions` and not to `/users`, `/audit` or `/api-keys`.
- **Test 2, "phone, website and avatar survive a reload…"**
  - Logs in as admin, finds the `editor` account's id via `POST /users/search`, and edits phone, website and avatar (`tests/e2e/fixtures/sample-image.png`).
  - Checks the values persist after a reload.
  - Removes the avatar through the confirm dialog and checks it stays gone.
  - Simulates a concurrent edit with an API `PATCH`, then checks that the stale save shows `user-edit-reload-latest`.
  - Reloads the latest data and checks that the next save succeeds.

## Relationships
- `tests/support/e2e/commands.ts`: supplies the imported helpers `mailedLinkUrl` (turns the received mail into the link URL to visit) and `expectMailTemplate` (asserts the mail's template).
- `tests/support/e2e/security-steps.ts`: supplies `enrolAuthenticatorApp`, which arms the authenticator so the staff role takes effect.
- `tests/support/e2e/steps.ts`: supplies `adminMenuLinks` (reads the menu's hrefs) and `signInWith` (form login).

## Notes
- The file also uses custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.step`, `cy.pickOption`, `cy.emailTo`, `cy.logout`, `cy.accountOf`, `cy.apiAs`, `cy.skipUnlessMailbox`). They are not imported here, and the file does not show where they are defined.
- `beforeEach` visits `/en`, calls `cy.restore()`, and visits `/en` again, so each test starts from restored seed state.
- The new account is logged into through the form rather than `cy.loginAs`, because no seed knows its address.
- Menu links are matched by `endsWith`, not by prefix, because the new user's language is Italian.
- A staff role grants nothing until an authenticator app is armed. The banner shows before enrolment and the menu appears after.
- Only the admin holds `assign:Role`, which is why the admin creates the manager. `manager` was chosen as a staff role every tier has, with webhook screens but no access to accounts, audit or keys.
