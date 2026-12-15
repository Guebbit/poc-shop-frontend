---
source: src/modules/webhooks/components/WebhookDeliveriesFilters.vue
source_sha256: 6baab0040e245908f37fd1aa049748fbebca3c96219f54102e310dacdf3e5280
context_sha256: 74a8cdd9a4b1513e2c9a620eefd436037ee6f1d3eb0fd96704c4027ded85a6a3
generated_at: 2026-12-14T13:12:46.040349+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/components/WebhookDeliveriesFilters.vue

## Purpose
The webhook delivery log's filter bar, table and pager in one component. It holds the filter form's local state and turns it into a `search` emit. Everything else renders from props the parent passes back in, so it never fetches data itself. It follows the same split as `src/modules/observability/components/AdminAuditTab.vue`.

## Key elements
- **Props**: `deliveries`, `total`, `pages`, `loading`, `subscriptions`, `replayingIds` (a `Set<string>` of deliveries with a replay in flight), and optional `initialFilters`.
- **Emits**:
  - `search(filters)`: the visitor asked for a filtered page.
  - `replay(id)`: the visitor asked to replay one delivery.
  - `refresh()`: the visitor asked to re-read the same page past the one-hour cache.
- **`filters`**: a `reactive<WebhookDeliveryFilters>` with `subscriptionId`, `status` and `page`. It is seeded once from `initialFilters`, so a deep link such as "view deliveries for this subscription" opens already filtered. `page` defaults to 1.
- **`subscriptionOptions` / `statusOptions`**: select items. Each starts with an "all" row whose value is `null`. Status options are built from `WebhookDeliveryStatus`.
- **`subscriptionChoice` / `statusChoice`**: models for the two selects, built with `useAnyFilterChoice`. They map the `null` "all" row to an absent filter.
- **`tableHeaders`**: computed localized `CoreDataTableHeader<WebhookDelivery>[]`. The columns are createdAt, subscriptionId, eventType, eventId, attempt, status, responseCode, durationMs, error, nextAttemptAt, and a synthetic `actions` column.
- **`subscriptionLabel(id)`**: shows the subscription URL, or the raw id if the subscription isn't in the cache.
- **`subjectLink(delivery)`**: builds a link to the record that an event concerns. It returns `undefined` unless all of these hold:
  - the event family declares a target route (`eventTargetRouteOf`);
  - the row has a `subjectId`;
  - the route exists in the build (`linkIfRouted`);
  - the session may enter it (`canAccess`).
  The result is wrapped with `routerLinkI18n`.
- **`statusLabel` / `statusColor`**: the label is localized. The color is `success` for `succeeded`, `error` for `exhausted`, and `secondary` for any other status.
- **`handleSearch`**: resets `page` to 1 and emits `search` with a copy of the filters.
- **`handlePageChange(page)`**: sets `page` and emits `search`.
- **Template**: a card with a form holding two `v-select`s, a Search button and a Refresh button. Below it are a "showing X of total" status line and a `DataTable` with per-column slots. The `eventType` slot renders a `RouterLink` to the subject when `subjectLink` returns a link. The visible part of the file ends partway through that slot.

## Relationships
- `src/modules/webhooks/types.ts`: provides `WebhookDeliveryFilters`.
- `src/modules/webhooks/enums.ts`: provides `WebhookDeliveryStatus`, used for the status options, labels and colors.
- `src/modules/webhooks/views/WebhookDeliveries.vue`: the parent view. It listens for `search`, `replay` and `refresh`, does the fetching and URL query sync, and owns `replayingIds`. It passes the data and load state back in.
- `src/modules/webhooks/tests/webhook-deliveries-rows.spec.ts`: a test in the same module. The `data-test` hooks on the filters, refresh button and rows (`webhook-delivery-row`, `webhook-delivery-subject`, `webhook-delivery-event`) suggest it queries them, but the visible content doesn't confirm this.
- `src/modules/webhooks/index.ts`: a module neighbor in the graph. The visible content shows no direct interaction.
- Shared infrastructure: `DataTable`, `ListPagination`, `useAnyFilterChoice`, `eventTargetRouteOf`, `linkIfRouted`, `canAccess`, `routerLinkI18n`, `useSessionStore`, and the date formatters.

## Notes
- The "all" select rows use `null`, not `undefined`, because Vuetify treats an `undefined` item value as "use the title". That would submit the translated label as the filter.
- Both selects call `handleSearch` on `update:model-value`, so changing a filter searches immediately. The form submit also calls it.
- `filters` is deliberately read once from `initialFilters`. An ESLint disable on the `filters` declaration marks this. Later prop changes won't re-seed the form.
- `handleSearch` always resets to page 1, because the old page number belongs to the previous filter set.
