---
source: src/modules/webhooks/tests/webhooks-list-view.spec.ts
source_sha256: 5ee6d8412a0ded4e015c10b3327c5a81a18e24ad0fd3aa088317aab1968d17de
context_sha256: 423f2d6487c8a95e8cfc75a132a49ce5fb527123798896adbfd63a638b273550
generated_at: 2026-12-14T13:19:03.390004+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/webhooks-list-view.spec.ts

## Purpose
Vitest spec for the webhook subscriptions list page (`WebhooksList.vue`). It covers two behaviors: sorting is done on the server (a header click writes `filters.sort`, and the URL is the first source read), and a failed load makes the empty table say the load failed instead of "no data". Only one client call is mocked, so the real store, search and page run together.

## Key elements
- `vi.mock('@api', ...)` keeps the real `@api` exports and replaces only `listWebhookSubscriptions` with `vi.fn()`.
- `router` is a memory-history router. It mounts `collectModuleRoutes(enabledModules)` as children of `/:locale`, rendered through `RouterView`.
- `emptyPage()` builds an empty first-page response (`items: []`, page 1, pageSize 10, totalItems 0, totalPages 1). It uses `contractBody` with `schemas.ListWebhookSubscriptionsResponse`.
- `beforeEach` sets a fresh Pinia, clears mocks, loads the `en` locale, and navigates to `/en/webhooks/subscriptions`.
- Test group "sorting on the server":
  - `?sort=-url` in the URL becomes the first request, with `sort: ['-url']`.
  - Clicking the "URL" header (starting from `?page=2`) sends `sort: ['url']` with `page: 1`, and `router.currentRoute.query.sort` becomes `'url'`.
- Test group "a failed load": when the mock rejects with `Error('network down')`, the table text contains "Couldn't load this list. Try again." and does not contain "No data available".

## Relationships
- `src/modules/webhooks/views/WebhooksList.vue` is the component under test. It is mounted with the router, Vuetify and i18n plugins.
- `tests/support/unit/wire-modules.ts` provides `wireModulesIntoCore()`. It is called at module load, before the mock and router are set up.
- `tests/support/unit/orval-fixture-schema.ts` provides `contractBody`. It makes the mocked response match the generated Orval schema.
- It also imports `@api`, `@api/schemas`, `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- The tests use the real module routes, so the route `/en/webhooks/subscriptions` must exist in the enabled modules.
- Assertions on the "URL" header and on the error and empty-state strings depend on the English locale text.
- The URL update after a header click is asynchronous, so the test checks it with `vi.waitFor`.
