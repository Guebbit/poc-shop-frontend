---
source: src/modules/webhooks/store.ts
source_sha256: cf352da98a29595e9ff9477a8de4d8a1e63212f09543eb34cdb8727f5af8dae9
context_sha256: adb6f1c458205b608deb6a6da28367bf09188b25cac3018d44a0cbf6a0667f53
generated_at: 2026-12-14T13:14:54.806922+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/store.ts

## Purpose
Pinia store (`useWebhooksStore`, id `'webhooks'`) for webhook subscriptions and their delivery log. It wraps two `useStructureCrudApi` instances (subscriptions with CRUD, deliveries with read and replay only) and adds hand-written actions for cases the generic CRUD shape doesn't cover. The main case is one-time plaintext secrets, which must not be cached.

## Key elements
- **`useWebhooksStore`**: the exported store. It also covers the event catalogue (`listWebhookEvents`) that feeds both forms. The rest of that part of the file isn't shown here.
- **Subscriptions CRUD instance** (`resourceKey: 'webhooks-subscriptions'`, `staleTime: 0`):
  - Exposes the dictionary, list, `getRecord`, `addRecord`, `editRecord`, the selected id and record, filters, loading state, pagination, and the fetch/watch/update/delete helpers. Several are renamed, e.g. `fetchList` becomes `fetchAllSubscriptions`, `watchOne` becomes `watchSubscription`, and `watchList` becomes `watchSubscriptionsSearch`.
  - `list` fetches up to `MAX_PAGE_SIZE` items (the API's page-size ceiling) to backfill the deliveries filter dropdown.
  - `search` is paginated and filters by `enabled`, `autoDisabled` and `sort`. It passes `sort` through `sortTokensOf` with `WebhookSubscriptionSortItem`.
  - `get`, `update` and `remove` map to the matching API calls. There is no generic `create`.
- **`createSubscription(data)`**: calls `createWebhookSubscription` through `fetchAnySubscriptions`. It strips `secret` and `newSecret`, caches the rest with `editSubscriptionRecord`, and returns the full response so the create view can show the one-time reveal.
- **`createSecret(id)`**: adds a new secret to a subscription's ring. It uses the same scrub-and-cache pattern and returns the response, including `newSecret`.
- **`removeSecret(id, secretId)`**: calls the delete-secret route, which returns 204 with no body. It then re-fetches the subscription and caches it.
- **`enableSubscription(id)` / `disableSubscription(id)`**: separate action routes. They cache the returned record, which carries no secret.
- **`writingSubscription`**: computed flag, true while a write is in flight (`isLoadingSubscriptions(['write'])`).
- **`writeSettings()`**: shared settings for writes. The key is `['write', viewerId | 'guest']` and `forced: true`.
- **`SubscriptionFilters` / `DeliveryFilters`**: filter shapes. `DeliveryFilters` has `subscriptionId` and `status`.
- **Deliveries CRUD instance**: exposes the dictionary, list, filters, loading state and pagination, plus a total-rows value. A delivery is created by the backend's worker, never by this UI. The rest of this part of the file isn't shown here.

## Relationships
- Uses `@api` (generated client calls and `WebhookSubscriptionSortItem`), `@api/schemas` (page-size max), and `@types` for the data types.
- Depends on `@guebbit/vue-toolkit` (`useStructureCrudApi`, `useAsyncAction`), the shared `queryClient`, `useSessionStore` (viewer id for write keys), `sortTokensOf`, `translate`, and `getErrorMessage`.
- The views `WebhookCreate.vue`, `WebhookEdit.vue`, `WebhookTarget.vue`, `WebhookDeliveries.vue` and `WebhooksList.vue` sit next to the store in the dependency graph and are its consumers. The visible code comments mention only the create view, the target page's buttons, the edit/detail pages' `watchOne`, and the deliveries filter dropdown.
- `index.ts` is a graph neighbor of the store.
- `src/modules/webhooks/tests/store.spec.ts`, `webhook-create-view.spec.ts`, `webhook-edit-view.spec.ts` and `webhook-target-confirm-once.spec.ts` exercise the store directly or through the views.

## Notes
- **Never cache plaintext secrets.** `createSubscription` and `createSecret` do the scrub-and-cache inside the function passed to `fetchAny`, not in a `.then` on its result. `fetchAny` widens its return type to `| undefined` for the cached path, and these calls pass no `key`, so that path is unreachable.
- **Write keys include the viewer id.** An in-flight one-time secret for a previous user is therefore never shared with the next user's call.
- **`createSubscription` has no `writeSettings()`.** It passes no `key`, so it runs uncached and does not count toward `writingSubscription`.
- **`staleTime: 0`.** Deliveries, not edits, change a subscription's health (failure streak, auto-disable), so every open and list read refetches. The comment expects a 304 when nothing changed.
- **Subscription list size cap.** `fetchAllSubscriptions` is limited to the API's maximum page size. A tenant above that limit won't see every subscription in the deliveries filter dropdown, and the code accepts this.
- The file's docblock points to `docs/modules/webhooks.md` for further detail.
