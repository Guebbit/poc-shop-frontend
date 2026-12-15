---
source: src/modules/webhooks/components/SubscriptionStatusChip.vue
source_sha256: f98d89ff3ae4b13c67e1b85dd246e21833466920c857a5b6569e40e45470f80c
context_sha256: 7bc310e4edcc5f0a1d512a11830df4306b18bdfaa00e793e5bfdd722ec7a1ea6
generated_at: 2026-12-14T13:12:25.242044+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/components/SubscriptionStatusChip.vue

## Purpose
A small Vue component that renders a webhook subscription's status as a single chip: enabled, paused by hand, or auto-disabled by the failure guard. The wording and colour are defined here so the list and detail views show the same thing.

## Key elements
- **`subscription` prop**: `Pick<WebhookSubscription, 'enabled' | 'autoDisabledAt'>`. The component needs only these two fields.
- **`STATUS_COLOR`**: maps each `SubscriptionStatus` to a `ThemeColor`.
  - `enabled` maps to `success`.
  - `paused` maps to `secondary`.
  - `auto-disabled` maps to `error`.
- **`status`**: a computed value from `subscriptionStatusOf(subscription)`.
- **Template**: a small, tonal `<v-chip>` coloured by `STATUS_COLOR[status]`. Its label is `t('webhook-status.<status>')`, resolved through `vue-i18n`.
  - It carries `data-test="webhook-status"` and `data-status="<status>"` for tests.

## Relationships
- `src/modules/webhooks/domain/subscription-status.ts`: provides `subscriptionStatusOf` and the `SubscriptionStatus` type. The component adds no status logic of its own.
- `src/modules/webhooks/views/WebhooksList.vue` and `src/modules/webhooks/views/WebhookTarget.vue`: the list and detail views that this component is shared between. The module doc says it exists so they cannot drift apart.
- `src/modules/webhooks/index.ts`: a graph neighbour of this file. Nothing in the file itself shows how the two interact.

## Notes
- Labels come from i18n keys `webhook-status.enabled`, `webhook-status.paused` and `webhook-status.auto-disabled`. A new `SubscriptionStatus` value needs both a `STATUS_COLOR` entry and a translation key. The `Record` type makes TypeScript enforce the colour entry.
- The `data-status` attribute exposes the raw status value, so tests can assert on it without depending on the translated text.
