---
source: tests/e2e/specs/journeys/op32-people-and-keys-ask-a-fresh-session.cy.ts
source_sha256: bcd75c4f457fa6be819263e808a7b2e9b1adbcc793d3e7e901080d5d278b2ab3
context_sha256: f89226a99f37e8670a72c5a7fdb440d633ef928eadfbd469fefbd1421ad031df
generated_at: 2026-12-14T14:15:36.126776+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op32-people-and-keys-ask-a-fresh-session.cy.ts

## Purpose
Cypress end-to-end journey "OP32" checking that sensitive actions require a password re-entry (a "reauth" dialog) once the administrator's sign-in is older than the five-minute critical window. Granting a role, removing a role, creating an account with a role and minting an API key must ask. Editing a phone number and revoking a key must not. It is demo-only because it moves the demo backend's clock. It requires the modules `account`, `api-keys` and `users`.

## Key elements
- `PAST_CRITICAL_MS` (400,000 ms): each clock jump. It is past the 300 s critical window and inside the 600 s access-token life. The file also says it stays inside the staff idle limit, which the requests between jumps reset.
- `DAY_MS`: one day, used as the minted key's expiry offset.
- `UserLike`: minimal `{ role?: string }` shape read from the API.
- `wrongThenRight()`: drives the reauth dialog. It checks the dialog is visible, submits a wrong password and checks the error message shows and the dialog stays. It then clears the field, types the admin's real password (from `cy.accountOf('admin')`), submits and checks the dialog closes.
- `pickRole(userId, label)`: visits the user page, opens "manage access", picks a role option, then clicks continue and confirm.
- The single `it` runs these steps in order:
  1. Log in as admin and jump the clock.
  2. Grant `manager`, answer the dialog, then poll the API until the role is `manager`.
  3. Edit the phone and check no dialog appears.
  4. Remove the role ("No staff role (customer)"), answer the dialog and poll until the role is no longer `manager`.
  5. Create an account with a role and answer the dialog.
  6. Create an API key, answer the dialog, check the revealed secret matches `/^sk_/`, then confirm it was saved and continue.
  7. Revoke the key and check no dialog appears and the status is `revoked`.
- `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.

## Relationships
- `tests/support/e2e/integrator.ts`: provides `datetimeLocalIn`, which fills the API key's expiry field with a datetime-local value one day ahead.
- `tests/support/e2e/steps.ts`: provides `eventually`, which polls the user's role (fetched in the test through a custom Cypress command) until the role predicate holds.
- The remaining custom Cypress commands used (`skipUnlessDemo`, `restore`, `accountInRole`, `accountOf`, `loginAs`, `travel`, `step`, `pickOption`, `apiAs`) are not imported here and are defined elsewhere.

## Notes
- The role-removal step has no clock jump of its own. The phone edit never asked for a password, so the earlier grant's password is still 400 s old, past the critical window.
- Each role-door call asks, including a repeat or a no-op.
- The test skips itself outside the demo backend (`cy.skipUnlessDemo()`).
- The dialog opens in the middle of the action. After the right password, the same action carries on once.
