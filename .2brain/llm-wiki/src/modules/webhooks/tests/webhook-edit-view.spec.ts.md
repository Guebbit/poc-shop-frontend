---
source: src/modules/webhooks/tests/webhook-edit-view.spec.ts
source_sha256: fa051a21d837e07750158a8f9b32dafed323756eab88cf0c488893200a7ddfe5
context_sha256: c687cabe6c53a877367b347bbbebfbdc21eefd58d7733f6564d77f008fbc8995
generated_at: 2026-12-14T13:18:28.481991+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/webhook-edit-view.spec.ts

## Purpose
Vitest suite that mounts the real `WebhookEdit` page against a real memory-history router and checks what the edit form sends to `updateSubscription`. It covers the PATCH rule that a cleared `description` must be sent as `null` (an empty string is invalid), and that an untouched field is omitted. It also covers the 412 reload flow and the absence of an enable/disable switch. The page's own load (`watchSubscription`) is left to `store.spec.ts`.

## Key elements
- `router`: a memory-history router. It has a `/:locale` parent with `RouterView`, and its children come from `collectModuleRoutes(enabledModules)`.
- `V_SELECT_STUB`: a stub for Vuetify's `VSelect`, a `<select multiple>` that emits `['note.published']` on change. It is the same stub `webhook-create-view.spec.ts` uses.
- `SUBSCRIPTION`: the `WebhookSubscription` fixture (`sub-1`, description "Orders feed") that every test loads and edits.
- `mountPage()`:
  - Seeds the store cache with `addSubscriptionRecord` and sets `selectedSubscriptionId`.
  - Mocks `watchSubscription`, `fetchEventCatalog`, `updateSubscription` and `fetchSubscription`.
  - Mounts `WebhookEdit` with the router, Vuetify and i18n plugins, attached to `document.body`.
  - Returns `{ wrapper, update, fetch }`.
- `beforeEach`: sets a fresh Pinia, clears the body, loads the `en` locale, then navigates to `/en/webhooks/subscriptions/sub-1/edit`.
- Tests:
  - Clearing the description sends `{ description: null }`.
  - Submitting an untouched form sends `{}`.
  - A 412 rejection leads to clicking `[data-test=webhook-reload-latest]`, which calls `fetchSubscription(id, { forced: true })`.
  - No `[data-test=webhook-enabled]` element exists, and `enabled` is never sent.

## Relationships
- `src/modules/webhooks/views/WebhookEdit.vue`: the component under test. The tests find it through the `data-test` hooks `webhook-description`, `webhook-reload-latest` and `webhook-enabled`, and through its `form`.
- `src/modules/webhooks/store.ts`: `useWebhooksStore` supplies the cache seeding (`addSubscriptionRecord`, `selectedSubscriptionId`). Its `watchSubscription`, `fetchEventCatalog`, `updateSubscription` and `fetchSubscription` actions are spied on.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to register the modules before the router is built.
- `tests/support/unit/fixtures.ts`: `aProblem(412, [...])` builds the rejection used in the conflict test.
- `tests/support/unit/orval-fixture-schema.ts`: `contractRequest` checks the request payloads against the generated `UpdateWebhookSubscriptionBody` schema (imported from `@api/schemas`) before comparing them.

## Notes
- The store actions are mocked, so the tests assert the payloads handed to `updateSubscription`. They don't test HTTP.
- Tests return promise chains rather than using `async/await`.
- `vi.spyOn(store, 'watchSubscription')` returns a bare `vi.fn()` as the unsubscribe function, cast with `as never`.
