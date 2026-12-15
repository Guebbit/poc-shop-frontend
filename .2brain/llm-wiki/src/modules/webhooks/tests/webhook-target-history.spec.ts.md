---
source: src/modules/webhooks/tests/webhook-target-history.spec.ts
source_sha256: 0c1a4ffdc086ea8d24798107bd3ad38fabf27575b32722136f1180f6e7c263e7
context_sha256: b2f0401914846f753c99ec7aac9323bc8e06c5fff57a95272cae500a0f020209
generated_at: 2026-12-14T13:18:49.631151+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/webhook-target-history.spec.ts

## Purpose
Vitest spec for the "History" link on a webhook subscription's page (`WebhookTarget.vue`). The link points to the audit log filtered on that subscription, and it should appear only for a caller who may read the audit log.

## Key elements
- **`router`**: a memory-history router built from the real module routes (`collectModuleRoutes(enabledModules)`) nested under `/:locale` with `RouterView`. The link therefore resolves to the real audit route.
- **`openSubscription()`**: registers an MSW handler for `GET */webhooks/subscriptions/s1` and navigates to `/en/webhooks/subscriptions/s1`. It then mounts `WebhookTarget` with `id: 's1'` and the router, Vuetify and i18n plugins, and awaits `flushPromises`. The response body comes from `contractBody<WebhookSubscription>(GetWebhookSubscriptionResponse, …)`. It describes an enabled subscription with one secret `k1` and an `actions` map.
- **`signIn(canReadAuditLog)`**: calls `signInForTest()`, sets a viewer (`operator1`, role `admin`) on the session store, and sets abilities. The tenant abilities are `[['read', 'AuditLog']]` when granted and `[]` otherwise. Platform abilities are always empty.
- **`beforeEach`**: installs a fresh Pinia and loads the `en` locale.
- **Tests** (`describe('WebhookTarget history')`):
  - With `read:AuditLog`, `[data-test=webhook-history]` has `href` `/en/audit?target=s1`.
  - Without it, that element does not exist.

## Relationships
- `src/modules/webhooks/views/WebhookTarget.vue`: the component under test.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the router is built.
- `tests/support/unit/msw-server.ts`: supplies the `server` used to stub the subscription read.
- `tests/support/unit/orval-fixture-schema.ts`: `contractBody` builds the fixture from the generated `GetWebhookSubscriptionResponse` schema.
- `tests/support/unit/fake-session.ts`: `signInForTest` establishes the signed-in state before the viewer and abilities are set.

## Notes
- The gate checked is the `read:AuditLog` ability in the tenant scope. The test name and the `signIn` helper's doc comment both say so.
- The subscription fixture's `actions` map is part of the payload. The test does not use it to assert anything.
