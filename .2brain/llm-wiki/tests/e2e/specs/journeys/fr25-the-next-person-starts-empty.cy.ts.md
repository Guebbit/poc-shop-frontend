---
source: tests/e2e/specs/journeys/fr25-the-next-person-starts-empty.cy.ts
source_sha256: 63440e0d2b920d21e6df1365fe2684856a8b4734a62c732d7634b2e6861bc324
context_sha256: 5674bf93be168d45eabc78afb8bb056938dca1e2d28fc0deeaf859c431d04319
generated_at: 2026-12-14T14:06:08.908113+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr25-the-next-person-starts-empty.cy.ts

## Purpose
A Cypress end-to-end journey for requirement FR25. It checks that a list loaded by one user is not served from memory to the next user who takes over the same tab, and that a logout in another tab sends a private page to sign-in with no previous rows left on screen. It requires the `account` and `notes` modules (`// requires-module: account, notes`).

## Key elements
- `ADMIN_ROW`: the seeded note title `'Welcome to the notes module'`, which only the administrator owns. If it appears for the second user, that is a leak.
- Test 1, "serves the next person no row of the administrator, and asks the server again":
  - The admin logs in and opens `/en/notes`.
  - `cy.switchUser('support')` changes user with no reload. `support` has `NoteAuthoring` and owns no seeded notes.
  - A `GET **/notes?*` intercept delays the response by 2500 ms and is aliased `@notes`.
  - The test opens the list through `cy.navigateViaMenu('admin', '/en/notes')`.
  - It asserts that `#notes-list-page` exists and that `ADMIN_ROW` is absent, both while the response is held back and after `cy.wait('@notes')`.
  - It also asserts that "Your session has expired" never appears.
- Test 2, "sends a private page to sign-in when another tab logs out, with no row left behind":
  - The admin sees the full list.
  - `otherTab.post({ type: 'logout' })` simulates a logout in another tab.
  - The URL must then include `/en/login` and `continue`.
  - `#login-page` must exist, the text "You must be logged to access this page" must show, and `ADMIN_ROW` must be gone.
- `beforeEach`: visits `/en` and calls `cy.restore()` to reset state.

## Relationships
- Imports `otherTab` from `tests/support/e2e/harness.ts` and uses it to post a `logout` message as if from a second browser tab.

## Notes
- The delayed response lets the test check the in-flight state. An unrendered page would also show no rows, so the test asserts that the page element exists first.
- Selectors rely on `data-test=list-row` and on the page ids `#notes-list-page` and `#login-page`.
- Assertions match visible English text, such as the login notice, and use `/en/` routes.
- The custom Cypress commands (`cy.step`, `cy.loginAs`, `cy.switchUser`, `cy.navigateViaMenu`, `cy.restore`) are defined outside this file.
