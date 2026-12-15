---
source: src/modules/webhooks/views/WebhooksList.vue
source_sha256: 74240b808412440428f9b47f9b12849f7bf177bdb23e454dc58ba419bdb78772
context_sha256: 1bd0e9b388f82efcfa7980f12b0218338f14c74d67a450b11f57ff19b2b5d6e4
generated_at: 2026-12-14T13:20:53.591237+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/views/WebhooksList.vue

## Purpose
Webhook subscriptions list/search page (`WebhooksListPage`). It connects the webhooks store's paginated search to a filter form and a `DataTable`. Each row has view, edit and delete actions.

## Key elements
- **Dual script blocks**: a plain `<script>` block sets `name: 'WebhooksListPage'`, because `<script setup>` can't declare a name. The name is used for devtools and `<KeepAlive>`.
- **Store wiring**: `useWebhooksStore()` supplies `watchSubscriptionsSearch` and `deleteSubscription`. `storeToRefs` supplies the filters, page items, page current/size/total and `loadingSubscriptions`.
- **`statusOptions`**: a computed list of status filter options (any/`null`, `enabled`, `paused`, `auto-disabled`) with i18n labels. "Any" uses `null` rather than `undefined`, because Vuetify would treat an `undefined` value as the title.
- **`statusChoice`**: made with `useAnyFilterChoice`. It maps the two server filters `enabled` and `autoDisabled` to one `SubscriptionStatus`. It reads with `statusOfFilter` and writes with `filterOfStatus`.
- **`tableHeaders`**: computed, localized columns (id, url, description, eventTypes, enabled, createdAt). `actions` is a `synthetic` column rendered through a slot.
- **`useListUrlState`**: syncs filters, page and page size to the URL. The URL params are `enabled` and `autoDisabled` (boolean) and `sort` (string).
- **`watchSubscriptionsSearch`**: returns `search` and `error`. Failures are shown as toasts via `notifyErrorMessages`. The error flag switches the table's empty text to "load failed".
- **`useListSearch`**: provides `handleSearch` and `handleReset`. Both restart from the first page and sync the URL.
- **Sorting**: `sortableKeys` comes from `sortFieldsOf(WebhookSubscriptionSortItem)`. `useServerSort` keeps the sort state in `filters.sort`. Only the API-sortable columns can be sorted.
- **Row-action errors**: `useBlockingError` and `useRowActions.runConfirmed` form the confirm → delete → toast pipeline. Failures show in an `InlineErrorAlert` above the table.
- **`handleDelete`**: confirms using the subscription URL, calls `deleteSubscription(id)`, then shows a success toast.
- **Template**:
  - A filter card with a status `v-select` and `PageSizeSelect`.
  - `ListSearchActions` with a create button linking to `WebhookCreate`.
  - A `DataTable` with custom cell slots. The slots show a description fallback (`EMPTY_VALUE`), event-type chips, `SubscriptionStatusChip`, a `formatDate` date, and the row actions.
  - Row actions are view (`WebhookTarget`), edit (`WebhookEdit`, shown when `item.actions.update`) and delete (shown when `item.actions.delete`). Button size comes from `useTouchFriendlySize`.

## Relationships
- `src/modules/webhooks/components/SubscriptionStatusChip.vue`: renders each row's status in the `enabled` column from the `subscription` prop.
- `src/modules/webhooks/domain/subscription-status.ts`: provides `SubscriptionStatus`, `statusOfFilter` and `filterOfStatus`, which map between the status select and the `enabled`/`autoDisabled` filters.
- `src/modules/webhooks/enums.ts`: `WebhookSubscriptionSortItem` determines which columns are server-sortable.
- `src/modules/webhooks/store.ts`: the source of the state and actions (search watcher, delete) used by the page.
- `src/modules/webhooks/tests/webhooks-list-view.spec.ts`: the spec for this view.

## Notes
- Search errors are ambient and shown as toasts. Delete errors block the list in place through `rowActionError`. This follows `docs/understand/request-flow.md`.
- Test hooks use `data-test` attributes: `filter-enabled`, `row-view`, `row-edit`, `row-delete` and `webhooks-list-row-action-error`.
- The status select also calls `handleSearch` on `update:model-value`, so changing the status searches immediately.
