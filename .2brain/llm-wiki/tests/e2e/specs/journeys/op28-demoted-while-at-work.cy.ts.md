---
source: tests/e2e/specs/journeys/op28-demoted-while-at-work.cy.ts
source_sha256: 62ec36aa3d4533755b5be05e6f4b029a819458a9af11e9a7c93ddd3f49e45c60
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:14:52.497388+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op28-demoted-while-at-work.cy.ts

## Purpose
A Cypress end-to-end journey (OP28) checking what happens when an administrator revokes a warehouse worker's role while they have the stock room open. It verifies that the server refuses the worker's next action at once, that the page follows without a reload, and that a ban ends the session and blocks fresh sign-ins until it is lifted. It declares `requires-module: account, inventory, users`.

## Key elements
- `MovementsLike`: a local interface for the part of a stock-movement list the test counts (`items?: unknown[]`).
- `describe('OP28 · Demoted while at work')`: one suite. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Single `it` test, written as a sequence of `cy.step(...)` stages:
  1. Log in as `warehouse`, open `/en/inventory`, and confirm the receipt form is present and the menu links include `/en/inventory`.
  2. Admin revokes the role via `POST /users/:id/revoke-role`.
  3. The worker submits a receipt through the form (product autocomplete, quantity 4). The test compares the admin-read movements list for the product before and after and expects the item count to be unchanged.
  4. Without a reload, `[data-test=admin-menu]` disappears and the pathname becomes `/en`.
  5. The user is still signed in as a customer: `[data-test=pinned-Cart]` exists and `/en/orders` shows `#orders-list-page`.
  6. Admin re-assigns the `warehouse` role. After `cy.reload()`, the menu links include `/en/inventory` again.
  7. Admin deactivates the user. Visiting `/en/inventory` shows `#login-page`, and a direct `POST {apiUrl}/account/login` with the account's credentials returns a status between 400 and 403.
  8. Admin activates the user, `cy.loginAs('warehouse')` works, and the menu again includes `/en/inventory`.

## Relationships
- Imports `adminMenuLinks` from `tests/support/e2e/steps.ts` and uses it to read the staff menu link targets and assert `/en/inventory` is present or restored.

## Notes
- The test also relies on custom Cypress commands (`cy.restore`, `cy.accountOf`, `cy.accountInRole`, `cy.subjectProduct`, `cy.loginAs`, `cy.apiAs`, `cy.step`) that are not defined in this file.
- The test reads `apiUrl` through `cy.env(['apiUrl'])` and calls the login endpoint with `failOnStatusCode: false` so the refusal status can be asserted.
- The ledger check uses an admin API read rather than the UI, because the worker's own view is no longer authorised after the demotion.
- Per the module comment, a role being widened is not pushed to the page, so the re-grant only appears after a reload. Narrowing is noticed the first time the server refuses a call.
