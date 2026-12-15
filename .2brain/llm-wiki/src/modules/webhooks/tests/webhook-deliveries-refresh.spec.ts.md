---
source: src/modules/webhooks/tests/webhook-deliveries-refresh.spec.ts
source_sha256: fa027984ee85e9a46fac7b4d88189b0ba82f941fb6d9bb68396bad1aa6b961c5
context_sha256: 336791d729823fb04e998adf30482b648b70cb2ced3cb070f2347e8e92c77f9e
generated_at: 2026-12-14T13:17:54.691762+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/webhook-deliveries-refresh.spec.ts

## Purpose
Integration-style Vitest spec for the Refresh button on the webhook deliveries log page. The store caches list reads for an hour, so a plain second `search()` would never hit the API. The test checks that Refresh forces a read past the cache and shows deliveries that arrived after the first load. Only the `listWebhookDeliveries` client call is mocked (with `listWebhookSubscriptions`, which the page also calls). The real store, search and page run together, and the test asserts on the requests that go out.

## Key elements
- **`vi.mock('@api', …)`**: keeps the real `@api` exports and replaces `listWebhookDeliveries` and `listWebhookSubscriptions` with `vi.fn()`.
- **`router`**: a memory-history router. It mounts `collectModuleRoutes(enabledModules)` as children of `/:locale`, so it is the real app routing limited to the modules this suite enables.
- **`EMPTY_PAGE`**: an empty first-page body (`page: 1`, `pageSize: 10`, `totalItems: 0`) that both list calls return.
- **`beforeEach`**: sets up a fresh Pinia and clears mocks. It resolves both mocks with `contractBody(...)` built from `schemas.ListWebhookSubscriptionsResponse` and `schemas.ListWebhookDeliveriesResponse`. It then loads the `en` locale and navigates to `/en/webhooks/deliveries?status=pending`.
- **Test `reads the same filters and page again, past the cache`**:
  - It mounts `WebhookDeliveries` with the router, Vuetify and i18n, and expects one `listWebhookDeliveries` call.
  - It clicks `[data-test=webhook-deliveries-refresh]` and expects two calls.
  - The last call must match `{ status: 'pending', page: 1 }`.

## Relationships
- **`src/modules/webhooks/views/WebhookDeliveries.vue`**: the component under test. Its refresh button is found by the `data-test` selector above.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time, before the mock and router are set up, to wire the modules into the core.
- **`tests/support/unit/orval-fixture-schema.ts`**: `contractBody` builds mock responses from the generated Orval schemas in `@api/schemas`, so they conform to the API contract.
- Also uses `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- The test passes only if the second call is a forced read. An ordinary cached `search()` would leave the call count at 1.
- `status=pending` is set through the route query, not through the UI. The test shows the filter carrying through to the refreshed request.
- The helper imports use relative paths with explicit `.ts` extensions, not aliases.
