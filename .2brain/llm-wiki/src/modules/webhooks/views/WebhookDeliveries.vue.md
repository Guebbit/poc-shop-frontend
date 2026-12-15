---
source: src/modules/webhooks/views/WebhookDeliveries.vue
source_sha256: 797729e7715e53f578da29bf81223beb3bc52c54caffe81ba29fe75443e9deb0
context_sha256: 204dea6ae2a9547e07f2826033689b3193e7da79bb287fd1d37c4c424559e025
generated_at: 2026-12-14T13:19:54.402096+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/views/WebhookDeliveries.vue

## Purpose
Delivery-log page for the webhooks module. It connects the store's paginated deliveries search to the `WebhookDeliveriesFilters` component and keeps the current filters and page in the route query string. A filtered view, such as failed deliveries for one subscription, can then be bookmarked or shared. It has its own route rather than being a tab.

## Key elements
- **Component name block**: a plain `<script>` block sets `name: 'WebhookDeliveriesPage'`. `<script setup>` can't declare a name itself, and the name is used for devtools and `<KeepAlive>`.
- **`useListUrlState`**: binds the store's `deliveryFilters` and `deliveryPageCurrent` to the URL. It accepts `subscriptionId` as a string and `status` only from `Object.values(WebhookDeliveryStatus)`, so hand-edited status values are ignored. It returns `sync` (aliased `syncUrl`), which writes the state back to the URL.
- **`initialFilters`**: a `WebhookDeliveryFilters` snapshot of the store's filters and page, taken once after URL hydration. It is passed to the filter bar as its starting state.
- **`search`**: comes from the store's `watchDeliveriesSearch({ onError })`. Failures are shown as toasts through `notifyErrorMessages`. The first search runs at setup via `void search()`.
- **`handleSearch(filters)`**: copies `subscriptionId` and `status` into `deliveryFilters`, sets `deliveryPageCurrent`, calls `syncUrl()`, then runs `search()`.
- **`handleRefresh`**: calls `search(true)`, which re-reads the same filters and page past the cache.
- **`replayingIds`**: a reactive `Set` of delivery ids with a replay in flight. It lets only that row show a spinner, instead of the whole table using `loadingDeliveries`.
- **`handleReplay(id)`**: calls the store's `replayDelivery`. On success it shows a `webhook-deliveries-page.success-replay` toast, and on failure an error toast. It removes the id from `replayingIds` in `finally`. The store updates its cache in place, so there is no re-fetch.
- **`onMounted`**: calls `fetchAllSubscriptions()` so the filter's subscription dropdown has data. Errors go to a toast through `useAmbientError`.
- **Template**: a single `WebhookDeliveriesFilters` inside `#webhook-deliveries-page`. It receives deliveries, totals, pages, loading, subscriptions, `replaying-ids` and `initial-filters`, and it emits `search`, `replay` and `refresh`.

## Relationships
- **`src/modules/webhooks/store.ts`**: `useWebhooksStore` supplies the actions (`fetchAllSubscriptions`, `watchDeliveriesSearch`, `replayDelivery`) and the refs for the list, filters, pagination, totals, loading flag and subscriptions cache.
- **`src/modules/webhooks/components/WebhookDeliveriesFilters.vue`**: the only child. It renders the filter bar and table, and the page handles its `search`, `replay` and `refresh` events.
- **`src/modules/webhooks/types.ts`**: provides the `WebhookDeliveryFilters` type.
- **`src/modules/webhooks/enums.ts`**: `WebhookDeliveryStatus` defines the allowed `status` values for the URL state.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor, but this file's code doesn't import or call it.
- **`src/modules/inventory/views/PreordersBoard.vue`**: listed as a graph neighbor, but there is no direct interaction in this file. The header comment says every list uses `useListUrlState`, so it is probably a sibling list view.
- **`src/modules/webhooks/tests/webhook-deliveries-refresh.spec.ts`**: a test file linked in the graph. This page's `handleRefresh` and `search(true)` are the likely subject, but the spec's contents aren't visible here.

## Notes
- `useListUrlState` hydrates the store's filters when it is called. `initialFilters` must therefore be built after that call, which is the current order.
- `handleSearch` stores only `subscriptionId` and `status` in `deliveryFilters`. The page number is kept separately in `deliveryPageCurrent`.
- The top-level `void search()` carries an ESLint disable for `no-floating-promises`. The toolkit's watch-search reports failures through its own `onError`.
- Background-read errors (subscriptions) and user-action errors (search, replay) both surface as toasts, because the page has no inline form to host an error.
- The page also uses shared helpers that are not graph neighbors: `notifyErrorMessages`, `useAmbientError`, `useListUrlState` and `useNotificationsStore` from `@guebbit/vue-toolkit`.
