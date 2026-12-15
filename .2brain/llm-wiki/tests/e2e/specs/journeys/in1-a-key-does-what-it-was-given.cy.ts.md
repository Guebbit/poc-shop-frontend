---
source: tests/e2e/specs/journeys/in1-a-key-does-what-it-was-given.cy.ts
source_sha256: e837cfb83f5c468dc99f38bb3be3ad171dee32960837ac657ca8a59a74b925fa
context_sha256: 3e5092988133516a8ebdf8c1b89fd2c6c6ab3ad902fa0aece242c227b081f669
generated_at: 2026-12-14T14:07:42.540762+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/in1-a-key-does-what-it-was-given.cy.ts

## Purpose
Cypress end-to-end journey "IN1" (tagged `@smoke`, requires modules `api-keys` and `webhooks`). It checks that an API key can do exactly what it was given. An admin mints a read-only key (`read:WebhookSubscription`) with a one-day expiry. The secret is shown once, a script reads with it, is refused a write, and is refused everything after revocation. A further step checks that logging out everywhere revokes keys the admin minted.

## Key elements
- `GIVEN` – the single permission granted to the key (`read:WebhookSubscription`).
- `DAY_MS` – one day in ms, used for the key's expiry.
- `KEY_NAME` – timestamp-based name so repeated runs on one backend don't collide.
- `A_WRITE` – a subscription body the key must not be able to create.
- The single `it` walks these steps:
  - **Mint**: fill the create form at `/en/api-keys/create` (name, permission, expiry) and submit.
  - **Reveal**: the secret must match `/^sk_/`. The curl line is parsed, and its bearer token must equal the secret and its path must end in `/locales`. Nothing is sent at this step, so the key stays unused. After confirming, the secret must not appear in the list page, even after a reload. The row shows status `active` and `data-used="no"`.
  - **Mail**: the admin gets a "key minted" email that mentions the key name but not the secret.
  - **Use**: a guest gets 401 on `GET /webhooks/subscriptions`, and the key gets 200.
  - **Curl key**: the key gets 200 on `GET /locales`, and a mistyped key gets 401.
  - **Write**: `POST /webhooks/subscriptions` with the key gets 403.
  - **Used flag**: poll `/api-keys` until `lastUsedAt` is set, then the UI row shows `data-used="yes"`.
  - **Revoke**: revoke via the row button and dialog. Status becomes `revoked`, the revoke button disappears, and both endpoints return 401.
  - **Logout everywhere**: mint a second key. After "log out everywhere" on `/en/profile`, that key gets 401, a "key revoked" mail mentions it, and after re-login the list shows it as revoked.

## Relationships
- `tests/support/e2e/harness.ts`: provides `requestAsGuest` and `requestWithKey`, the unauthenticated and bearer-key HTTP calls.
- `tests/support/e2e/integrator.ts`: provides `datetimeLocalIn`, which formats the expiry for the datetime-local input.
- `tests/support/e2e/steps.ts`: provides `eventually`, which polls until the key's `lastUsedAt` appears.
- `scripts/e2e/mail-filters.ts`: provides `byTemplate`, which matches the minted and revoked mails.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, which checks mail content for the key name or secret.

## Notes
- The permission was chosen deliberately. A guest can't read subscriptions, so a 200 proves the key was recognised, and the 403 on write comes from the missing `create:WebhookSubscription`, not from a missing login.
- The curl line is only parsed at the reveal step because a real call would mark the key as used before the "unused" assertion.
- The `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The mistyped key is made by changing the secret's last character to `x`, or to `y` if it already ends in `x`.
- The journey also uses custom Cypress commands (`cy.step`, `cy.loginAs`, `cy.accountOf`, `cy.emailTo`, `cy.apiAs`, `cy.mintApiKey`) that are defined elsewhere and not among this file's imports.
