---
source: tests/e2e/specs/journeys/in7-a-key-has-limits.cy.ts
source_sha256: ce88ad93ab537b08476c8dc8c8c0590119b583ddba92ba3db260898ed7c84af7
context_sha256: e6de6024e764a5fad89baba7a34ddbf29a742eda30b49e01fc01e15e99fae2fa
generated_at: 2026-12-14T14:09:03.392167+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/in7-a-key-has-limits.cy.ts

## Purpose
Cypress end-to-end journey "IN7 · A key has limits". It verifies that an API key is bounded: the admin cannot mint a key with a permission the admin lacks, a key with a single write permission can make only that write, a key cannot reach session-only routes, and the key stops working after its expiry. It also checks that the revoke dialog links to the audit trail filtered on the key. The file declares `requires-module: account, api-keys, observability, webhooks`.

## Key elements
- `HOUR_MS`: one hour in milliseconds. It is the key's lifetime, and the clock jumps twice that.
- `NOT_THE_ADMINS` (`read:ObservabilitySnapshot`): a platform permission no shop role carries. The mint attempt with it must fail.
- `GIVEN` (`create:WebhookSubscription`): the one write the key is given.
- `READS_THE_EVENT` (`read:User`): added because a webhook can only carry events its writer may read.
- `KEY_NAME`: a timestamped name so two runs on one backend don't read each other's row.
- `subscribed`: the webhook URL the key subscribes. It is a path on the demo receiver's origin, taken from the seeded subscription, because the SSRF guard lets that origin through.
- A single `it` that runs these steps in order:
  1. A mint attempt with `NOT_THE_ADMINS` shows the permission in the form and no secret reveal.
  2. A key with `GIVEN` and `READS_THE_EVENT` and a one-hour expiry is minted, and the secret is read from `secret-reveal-value`.
  3. `POST /webhooks/subscriptions` with the key returns 201.
  4. `GET /webhooks/subscriptions` returns 403. `GET /account` and `POST /api-keys` return 401.
  5. The admin sees the new subscription row in the webhooks list.
  6. The revoke dialog's link opens in a new tab (`target=_blank`). The dialog is then cancelled and the key stays.
  7. `/en/audit?audit-credential=<secret.slice(0, 11)>` shows the `admin.webhook_subscription.created` row with the key's `sk_` + 8-character prefix.
  8. The key list shows the key as used (`data-used=yes`) and `active`.
  9. On demo only, the backend clock is moved two hours ahead and the same POST returns 401. The browser clock is then moved with `cy.clock`, and the list shows `expired`.

## Relationships
- `tests/support/e2e/harness.ts`: provides `requestWithKey(secret, method, path, body?)`, which makes the API calls authenticated by the key and returns a response whose `status` is asserted.
- `tests/support/e2e/integrator.ts`: provides `seededSubscription()`, used to read the demo receiver's URL/origin, and `datetimeLocalIn(ms)`, which formats the expiry value typed into the `datetime-local` input.

## Notes
- The expiry steps are skipped when `liveProfile === true`. The demo backend's clock is moved with `cy.travel`, so live runs end at the session-only route checks.
- The "Expired" chip reads the browser clock, which `cy.travel` doesn't move. The test therefore uses `cy.clock(..., ['Date'])` and reloads the page.
- The two hours of idle time also exceed the admin's 30-minute staff session. The test waits for `nav-login-link` to appear and then signs in again as admin.
- The audit credential is taken with `slice(0, 11)`, not by splitting on `_`, because the base64url prefix may itself contain `_`.
- `beforeEach` visits `/en`, restores the seed state, and then visits `/en` again.
