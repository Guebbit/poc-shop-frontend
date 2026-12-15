---
source: src/modules/webhooks/tests/webhook-create-view.spec.ts
source_sha256: 9081ac341e2890bef1c3c59b2838724053aa347aba64321f3c97e8855e1f5082
context_sha256: 0117a97f3f1db5efd3f44f80f9c030b15536b937d89d6d0ed3999f7dc0eaa98c
generated_at: 2026-12-14T13:17:40.128825+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/webhook-create-view.spec.ts

## Purpose
Vitest suite for the webhook subscription-create page (`WebhookCreate.vue`). It mounts the real view against a real memory-history router and checks four things: what the form refuses before sending, the exact payload it sends, the one-time secret reveal, and where `Done` navigates. Store calls are spied at the store. The HTTP layer under them has its own suite.

## Key elements
- `router`: a real `vue-router` instance with memory history. It mounts `collectModuleRoutes(enabledModules)` under `/:locale`, so `Done` navigates for real.
- `V_SELECT_STUB`: replaces Vuetify's `VSelect` with a native multi-`<select>`. Its `change` event always emits `['note.published']`.
- `CREATED`: a `WebhookSubscriptionCreated` fixture (`id: 'sub-1'`, `secret: 'whsec_shown_once'`). It is typed against the generated contract, so a field added to or required by the contract breaks compilation.
- `mountPage()`: gets the webhooks store, mocks `fetchEventCatalog`, spies on `createSubscription`, and mounts the view with the router, Vuetify, i18n and the select stub. The spies are set before mount because the view destructures the store calls at setup. It returns `{ wrapper, create }`.
- `fillAndSubmit(wrapper, url)`: fills the URL and description, triggers the select change, submits the form, then flushes promises.
- `beforeEach`: installs a fresh Pinia, empties `document.body`, loads the `en` locale, and navigates to `/en/webhooks/subscriptions/create`.
- Test cases:
  - An invalid URL shows a field message and `create` is not called.
  - A valid submit calls `create` with `{url, description, eventTypes}`. The route stays on the create page, and the secret appears in `[data-test=secret-reveal-value]`.
  - A description that was typed and then cleared is omitted from the payload. The payload is validated with `contractRequest(schemas.CreateWebhookSubscriptionBody, body)`, and the serialized body must not contain `description`.
  - After the saved-secret checkbox is confirmed and `secret-reveal-continue` is clicked, the route becomes `/en/webhooks/subscriptions/sub-1`.
  - A rejected create (`aProblem(500, ...)`) shows `[data-test=webhook-create-error]` and stays on the create route.

## Relationships
- `src/modules/webhooks/views/WebhookCreate.vue`: the component under test.
- `src/modules/webhooks/store.ts` (`useWebhooksStore`): its `fetchEventCatalog` and `createSubscription` actions are spied or mocked.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load to wire the modules into the core.
- `tests/support/unit/orval-fixture-schema.ts`: `contractRequest` checks the sent body against the generated Orval schema.
- `tests/support/unit/fixtures.ts`: `aProblem` builds the API error used in the failure case.
- Also uses `@/i18n`, `@/ui/vuetify`, `@/kernel/registry`, `@/modules`, `@types` and `@api/schemas`.

## Notes
- The secret-reveal modal is teleported to `<body>`. Those assertions query `document` rather than the wrapper, and the mount uses `attachTo: document.body`.
- `Done` (`secret-reveal-continue`) stays disabled until the "saved" confirmation is checked. The suite treats this as the point of showing the secret once.
- `description` must be absent from the body, not `''` or `null`, because the contract doesn't allow either.
- Tests return promise chains instead of using `async/await`.
