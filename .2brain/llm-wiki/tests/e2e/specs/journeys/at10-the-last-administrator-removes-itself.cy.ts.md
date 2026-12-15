---
source: tests/e2e/specs/journeys/at10-the-last-administrator-removes-itself.cy.ts
source_sha256: 919a984254d0531cc96feea91ad53a9aebe4facf77ef07a012b4f3414be532ab
context_sha256: 8962b51e2f00a5513a690aa856a94325c399e1e75638f9b8eabc05b559409f7c
generated_at: 2026-12-14T13:49:21.041950+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at10-the-last-administrator-removes-itself.cy.ts

## Purpose
Cypress end-to-end story (AT10) that pins one outcome: when the tenant's only administrator switches its own account off through "manage access", nothing stops it, and nothing in the app can undo it. There is no guard and no repair command by design, because a locked-out tenant is fixed in the database by a technician. The file tests the lock-out and nothing beyond it. It is tagged `// requires-module: account, api-keys, users`.

## Key elements
- `describe('AT10 · The last administrator removes itself')`: holds one `it` journey. Its `beforeEach` visits `/en`, runs `cy.restore()`, then visits `/en` again.
- Journey steps, each marked with `cy.step`:
  1. The admin opens `/en/users/<adminId>`, unchecks the active toggle, and clicks continue. A `POST .../deactivate` call is intercepted as `saveAccess`.
  2. The self-lock-out warning (`user-access-self-warning`) appears. The admin confirms, and the call returns 200.
  3. Visiting `/en/users` lands on the login page (`#login-page`).
  4. Logging in with the admin's own credentials fails. `login-error` is shown and the URL stays on `/login`.
  5. As `moderator`, `/en/api-keys` is turned back (checked with `isTurnedBack`).
  6. As `moderator`, `POST /users/<customerId>/assign-role` with `role: 'admin'` returns 403. A `GET` of that customer shows no `role`.
  7. The admin's page shows no edit link (`user-go-to-edit`) and no manage-access control (`user-manage-access`) to the moderator. `POST /users/<adminId>/activate` returns 403, and the admin's `active` is still `false`.

## Relationships
- `tests/support/e2e/harness.ts`: provides `loginDevice`, which signs in as a role to get a device, and `requestAsDevice`, which sends raw API requests with that device. These are used for the 403 assertions.
- `tests/support/e2e/steps.ts`: provides `isTurnedBack`, which asserts that an admin-only page refuses the current user.

## Notes
- The test describes the lock-out as intended behavior. A future guard or repair path would make it fail on purpose.
- The spec also relies on custom Cypress commands defined elsewhere (`cy.restore`, `cy.step`, `cy.accountInRole`, `cy.accountOf`, `cy.loginAs`, `cy.apiAs`).
- Because the whole story is one `it`, steps depend on the earlier steps: the admin is deactivated first, and the later steps check the state that results.
- Only a holder of `assign:Role` can hand roles out, and only a role manager can change an account that holds a role. The moderator has neither permission, which is why the 403 responses are expected.
