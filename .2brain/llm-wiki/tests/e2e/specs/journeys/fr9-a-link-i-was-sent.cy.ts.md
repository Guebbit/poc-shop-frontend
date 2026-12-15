---
source: tests/e2e/specs/journeys/fr9-a-link-i-was-sent.cy.ts
source_sha256: 2acb6abf0d4f477a411ccaa3d44ae5a59356bca58e50899368bd62c9494b1dcf
context_sha256: f9127fb138172b88ea77ad7667a7dfc1b89a116dfc4369350cf74fe55b8a9a69
generated_at: 2026-12-14T14:07:26.121063+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr9-a-link-i-was-sent.cy.ts

## Purpose
Cypress end-to-end journey for FR9: a customer who is not logged in opens a link from a mail. The spec checks that they are sent to the login page with the target remembered, that logging in lands them on the linked order and not on Home, and that another customer's order or return gives a not-found page instead of a hang or a crash. It also covers staff-only links opened by a customer and by staff. The file is tagged `requires-module: account, orders, returns`.

## Key elements
- `signIn(role)`: helper that fills the login form (`[type=email]`, `[type=password]`) with the seeded persona for `role` and submits it. If the account has a `totpSecret` (staff), it calls `answerChallengePage(totpSecret)` for the authenticator step.
- Test 1, "logging in lands on the order that was linked…":
  - A guest visits `/en/orders/<order.paid>`, sees `#login-page`, and the `continue=` query param contains the order path.
  - After logging in as `user`, the path equals the order URL, `#order-target` and `[data-test=order-number]` exist, and `#home-page` does not.
  - The stranger's order (`order.otherPending`) shows `#error-page` at `/en/error/404/error-page.not-found`, with no `#order-target`.
  - After switching to the `editor` user, the stranger's return (`return.requested`) shows `#error-page` and no `#return-target`.
- Test 2, "a staff link sent to a customer turns back with a notice…":
  - A guest opens `/en/orders/<id>/edit` and gets the login page with `continue=`.
  - A customer signing in ends on `/en` (`#home-page`) with a `.v-alert` notice and no loop.
  - After a restore, the same link opened by a guest who signs in as `manager` lands on the edit path.

## Relationships
- Imports `answerChallengePage` from `tests/support/e2e/login-challenge.ts`. `signIn` uses it to answer the authenticator-code page after a staff login.
- Test 1's inline login does not go through `signIn` or `answerChallengePage`. It signs in as `user`, which has no TOTP step.

## Notes
- `beforeEach` visits `/en` and then calls `cy.restore()`, so each test starts from restored seeded data.
- The spec also relies on custom Cypress commands (`cy.accountOf`, `cy.subjectId`, `cy.restore`, `cy.switchUser`, `cy.step`) that are not defined in this file.
- The API answers 404 rather than 403 for records another customer owns, so the visitor can't tell whether the record exists. The page shows this through the shell's Error page.
- Test 1 repeats the login steps inline instead of calling `signIn`.
