---
source: tests/e2e/specs/journeys/op19-only-a-role-manager-hands-out-roles.cy.ts
source_sha256: 18113adaaae79fa48b6ac2d04d66a4c7c2f8ab6b76ac1fc516338d3cc1483c7e
context_sha256: 09dc940c7d7b5244ee7c1f4f61dfb7c6b1209dd234a34015eb9bf3531c2539fe
generated_at: 2026-12-14T14:12:44.538732+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op19-only-a-role-manager-hands-out-roles.cy.ts

## Purpose
Cypress end-to-end journey "OP19" verifying that only a role manager (the administrator, holding `assign:Role`) can grant or revoke staff roles, and that accounts holding a role can only be changed by a role manager. It checks both the UI (what is offered or hidden) and the server (403 refusals when requests are made by hand). It requires the `account`, `users` and `webhooks` modules (`// requires-module` header).

## Key elements
- `UserLike` / `AuditRowLike`: minimal local types for the user fields (`role`, `phone`, `active`) and audit rows (`action`, `actorRole`, `metadata.reason`) the stories read.
- `grantRole(userId, role)`: visits the user page, opens the access dialog, picks a role, continues and confirms, then waits for the `assign-role` POST.
- `roleIs(userId, role)`: asserts, via the admin API, the role the backend reports (`undefined` for a customer).
- `roleRefusedByHand(userId, role, as)`: logs in a device as the given role, POSTs `/users/:id/assign-role`, expects `403`, then checks the target is still a customer.
- `noRoleOffered(...)`: moderator case. The access dialog opens but its role picker is disabled, and a by-hand request is refused.
- `noDoorOffered(...)`: support case. An edit door is shown but no `user-manage-access` button, and a by-hand request is refused.
- Test 1: moderator and support are refused. The administrator promotes the seeded `unverified` account to manager. That user sees the staff enrollment banner and no admin menu until `enrolAuthenticatorApp()` runs. After that, the manager menu shows `/en/webhooks/subscriptions` but not `/en/users`. An `access.role.assigned` audit row with `actorRole` `admin` is expected.
- Test 2: a moderator sees no edit or access controls on an administrator's page, and `POST /users/:id/revoke-role` returns 403. The admin's role is unchanged.
- Test 3: support, and then the moderator, are refused changes to the manager and operator accounts. Refusals are 403 `ROLE_MANAGEMENT_REQUIRED`: support via `PATCH /users/:id`, the moderator via `POST /users/:id/deactivate`. The moderator can create a customer but is offered no role field. The admin can still edit the manager's phone. Audit rows with `security.forbidden` and `metadata.reason` of `role_protected` are expected for both support and moderator.

## Relationships
- `tests/support/e2e/steps.ts`: provides `adminMenuLinks`, `eventually` (polls the audit trail) and `refusedWith` (asserts status and error code for a by-hand request).
- `tests/support/e2e/harness.ts`: provides `loginDevice` and `requestAsDevice`, used to issue raw API requests as a seeded account's device.
- `tests/support/e2e/security-steps.ts`: provides `enrolAuthenticatorApp`, used to arm the promoted user's authenticator.
- `tests/support/scenario-description.ts`: supplies the `E2ERole` type for the `as` parameter.

## Notes
- The `describe` title reads "OP19 · Nobody hands out more than they hold", which differs from the file name and module doc.
- The file also relies on global Cypress custom commands (`cy.restore`, `cy.loginAs`, `cy.switchUser`, `cy.accountInRole`, `cy.apiAs`, `cy.pickOption`, `cy.step`) that are not defined here.
- `beforeEach` visits `/en`, calls `cy.restore()` and visits `/en` again to reset to the seeded state.
- Test 1 promotes the seeded `unverified` account. The promotion only takes effect for that user after a fresh sign-in via `cy.switchUser('unverified')`, and the staff menu appears only once an authenticator app is armed.
- `grantRole` waits on the `assign-role` response whether it succeeds or fails, so callers must assert the outcome themselves.
