---
source: tests/e2e/specs/journeys/in2-a-key-follows-its-minter.cy.ts
source_sha256: 548ad36e117037726fde0f7e0c59e5f4ea4aedb632de7d2428d5d65e7a0f7ac5
context_sha256: 8becb073a0226d6253cc775dbdb87c90e3746f45d6c86e36db70f702e41f5811
generated_at: 2026-12-14T14:07:58.809545+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/in2-a-key-follows-its-minter.cy.ts

## Purpose
Cypress end-to-end journey "IN2 · A key follows its minter". It shows that an API key is only as valid as the account that minted it. A shopper promoted to administrator mints a read-only key. The story then bans, unbans, demotes and re-promotes that account, and finally removes its authenticator app. At each step it checks how the key behaves. The spec requires the modules `account, api-keys, users, webhooks`.

## Key elements
- `GIVEN` – the single permission the key is granted (`read:WebhookSubscription`).
- `DAY_MS` – one day in milliseconds, used as the key's lifetime via `datetimeLocalIn`.
- `ONE_STEP_MS` – 31 s wait, longer than one TOTP step, so the next code is newer than the last one used.
- `KEY_NAME` – `in2-reader`, the name used in the create form and to find the key in the list.
- `expectKeyStatus(status)` – visits `/en/api-keys` and asserts the key row's `data-status` chip (`active`, `suspended` or `revoked`).
- `AuditRowLike` – minimal audit row shape (`action`, `actorRole`).
- A single `it` that runs the story in order:
  1. The promoted minter enrols an authenticator app and creates the key through the UI. The key reads with 200.
  2. A moderator sees no `user-manage-access` control. A direct `deactivate` call is refused with 403 `ROLE_MANAGEMENT_REQUIRED`, and the key still reads.
  3. The root admin bans the minter through the access dialog. The key then gets 401 and the list shows `suspended`.
  4. `activate` restores the key (200, `active`).
  5. `revoke-role` makes the key get 403. Re-assigning the admin role brings back 200.
  6. The audit log is polled for an `admin.user.banned` row with `actorRole` `admin`.
  7. The minter logs in through the 2FA challenge and removes the authenticator app. The key then gets 401 and its status is `revoked`.

## Relationships
- `harness.ts`: provides `requestWithKey` (calls the API with the secret key), `loginDevice` (a device session for the moderator) and `totpCodeFor` (TOTP codes from the secret).
- `integrator.ts`: provides `datetimeLocalIn` for the key's expiry field.
- `security-steps.ts`: provides `enrolAuthenticatorApp` (returns the TOTP secret) and `loginToChallenge` (logs in up to the 2FA challenge).
- `steps.ts`: provides `eventually` (polling for the audit row and the final 401) and `refusedWith` (asserts the moderator's refused request).

## Notes
- The authenticator removal step must stay last. Removing the app revokes all of the minter's keys, and the earlier steps need the key alive.
- Three different outcomes are distinguished on purpose:
  - A banned minter gives 401 and a `suspended` status.
  - A demoted minter gives 403, because the key floors to the customer rules the minter holds now.
  - A removed authenticator gives 401 and a `revoked` status, which is permanent.
- The enrolment comment says a staff role grants nothing until an authenticator app is armed, and a key lends only what its minter holds.
- The fixed `cy.wait(ONE_STEP_MS)` is deliberate. The backend accepts each TOTP step only once, so only real time produces a newer code. The ESLint no-unnecessary-waiting rule is disabled on that line.
- The spec also relies on custom Cypress commands (`cy.restore`, `cy.accountInRole`, `cy.accountOf`, `cy.apiAs`, `cy.loginAs`, `cy.switchUser`, `cy.logout`, `cy.step`) that are not defined in this file or imported from it.
