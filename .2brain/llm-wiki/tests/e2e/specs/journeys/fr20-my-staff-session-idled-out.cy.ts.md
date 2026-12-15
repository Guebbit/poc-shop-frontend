---
source: tests/e2e/specs/journeys/fr20-my-staff-session-idled-out.cy.ts
source_sha256: 35c7836f94a086064ea262653e27a7d9a2d8b49c53a8bc1bdd8d3abf1b37bf50
context_sha256: f9127fb138172b88ea77ad7667a7dfc1b89a116dfc4369350cf74fe55b8a9a69
generated_at: 2026-12-14T14:05:06.120030+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr20-my-staff-session-idled-out.cy.ts

## Purpose

A Cypress end-to-end journey (FR20) covering a staff editor whose session goes idle while a product edit form is open. It checks that a "still there?" dialog appears at 28.5 idle minutes and holds focus, that pressing Stay extends the session and keeps the typed value, and that the later save succeeds. It also checks that an idle sign-out at the 30-minute staff limit shows the login page with the edit page remembered, and that signing in again returns to that page. The header notes that typed values do not survive an idle sign-out. It cites WCAG 2.2.1 (level A) for the warning and extension, and 2.2.5 (level AAA) for keeping data.

## Key elements

- `MINUTE_MS`: one minute in milliseconds, used to size the simulated time jumps.
- `FIRST_PRICE` (`'31.50'`): the price typed before the first walk away, then saved after the extension.
- `LOST_PRICE` (`'99.00'`): the price typed before the walk away that ends the session. It is expected to be lost.
- `describe('FR20 · …')` with a single `it` written as a regular `function` so `this.skip()` works. `beforeEach` visits `/en` and calls `cy.restore()`.
- The test runs these steps, each marked with `cy.step`:
  1. Skip unless in demo mode (`cy.skipUnlessDemo()`). Log in as `editor`, open `/en/products/<id>/edit` for the `product.inStock` subject, and type `FIRST_PRICE`.
  2. `cy.travelEverywhere(28.5 * MINUTE_MS)`. Assert `[data-test=idle-session-dialog]` is visible and that the focused element is inside a `[role=alertdialog]`.
  3. Click `[data-test=idle-session-stay]`. A `POST **/account/sessions/current/touch` intercept collects status codes, and at least one must be 2xx. Assert the dialog is gone and the price is still `FIRST_PRICE`.
  4. Travel another 10 minutes and submit the form. A `PATCH **/products/<id>` intercept must record a 200, and the test waits for the product reload (`@productReloaded`).
  5. Type `LOST_PRICE` once the field is enabled again, then travel 31 minutes. Assert `#login-page` exists and the `continue` query parameter contains the edit path.
  6. Log in again with the editor's account from `cy.accountOf('editor')` (email, password, and an optional TOTP secret), and assert the pathname equals the edit path.

## Relationships

- Imports `answerChallengePage` from `tests/support/e2e/login-challenge.ts`. It is called only when the editor account has a `totpSecret`, to answer the authenticator-code page shown after the password form is submitted in the final step.

## Notes

- The first line, `// requires-module: account, products`, declares the modules this spec needs.
- The spec also relies on custom Cypress commands (`cy.restore`, `cy.skipUnlessDemo`, `cy.subjectId`, `cy.step`, `cy.loginAs`, `cy.travelEverywhere`, `cy.accountOf`). They are defined elsewhere and not visible in this file.
- `cy.travelEverywhere` moves both clocks together. The server clock decides when the session ends, and the browser's Date-only clock lets the page's countdown notice.
- The jump also ages the access token. The first touch or save may therefore return 401, which the app refreshes and repeats. The assertions only require that one response is a success (2xx for touch, 200 for save).
- Before typing `LOST_PRICE`, the test waits for the price input to be enabled. The form stays disabled until the product reload completes, so checking earlier would pass too soon.
