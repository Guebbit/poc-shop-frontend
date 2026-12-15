---
source: src/modules/webhooks/tests/webhook-target-confirm-once.spec.ts
source_sha256: 7879a3d399c683bcaa053eeead975ef88eb4a0a4421e32871895e4808aac10ab
context_sha256: 5abf115958838e6685d2f49eae2460280be44cbb8b43eaa2ca12dcf16324edba
generated_at: 2026-12-14T13:18:43.492944+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/webhook-target-confirm-once.spec.ts

## Purpose
Vitest spec for the `WebhookTarget` page. It checks that the confirm-then-write controls (remove a signing secret, delete the subscription, pause the subscription) ignore a second press made before the first confirmation resolves. Each control must ask once and write once. A second group of tests checks that the page shows or hides controls according to the subscription record's own `actions` flags.

## Key elements
- `router`: a memory-history router that mounts the real module routes under `/:locale`. It comes from `collectModuleRoutes(enabledModules)`, so the page's links resolve.
- `SUBSCRIPTION`: a seeded `WebhookSubscription` fixture. It has two secret IDs, with `sec-1` retiring on `2026-01-02`. All actions are allowed except `enable`.
- `mountPage()`: seeds the Pinia webhooks store with the subscription. It then does the following:
  - Stubs `watchSubscription` so the page doesn't load on its own.
  - Sets `selectedSubscriptionId`.
  - Spies on `removeSecret`, `deleteSubscription` and `disableSubscription`, each resolving to `undefined`.
  - Spies on `useDialogStore().confirm`, resolving to `true`.
  - Mounts `WebhookTarget` with the router, Vuetify and i18n plugins.
  - Returns `{ wrapper, removeSecret, deleteSubscription, disableSubscription, confirm, store }`.
- `beforeEach`: creates a fresh Pinia, loads the `en` locale, and navigates to `/en/webhooks/subscriptions/sub-1`.
- Describe "a double press…": for the secret-remove, delete and disable buttons, the test fires two clicks concurrently via `Promise.all`. It then expects `confirm` and the matching store write to each have been called exactly once. The buttons are found by `data-test` hooks `webhook-secret-remove` (first match), `webhook-delete` and `webhook-disable`.
- Describe "what the page offers…":
  - The secret table's `webhook-secret-retires` cells show a date for the superseded secret and "Current" for the newest.
  - An auto-disabled subscription shows enable instead of disable. `webhook-status` has `data-status="auto-disabled"`, and `webhook-status-intro` mentions "repeated".
  - When every `actions` flag is false, none of the delete, enable, disable, rotate-secret or secret-remove controls render.

## Relationships
- `src/modules/webhooks/store.ts` (`useWebhooksStore`): the store is seeded with `addSubscriptionRecord`, and its write and watch methods are spied on, so nothing real is written.
- `src/modules/webhooks/views/WebhookTarget.vue`: the component under test, exercised through its `data-test` selectors.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load so the module registry is wired before the router and page are built.

## Notes
- The concurrent-click pattern only exercises the guard because `confirm` is mocked to resolve asynchronously. The second click lands while the first is still awaiting the answer.
- The page's own load is deliberately bypassed (`watchSubscription` is mocked), so these tests don't cover data fetching.
- Some cases re-call `store.addSubscriptionRecord` after mounting to swap in a variant record, then await `flushPromises()`.
