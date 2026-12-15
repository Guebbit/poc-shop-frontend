---
source: src/modules/webhooks/enums.ts
source_sha256: 0af39e08e4d51a65ccf47a500b579566a992b97ad51501acd7e583aacf5f55d0
context_sha256: f6c1d31f312837a077c036f2075c039291e07dd61b68ebd4d04bb1f869da2ca4
generated_at: 2026-12-14T13:13:21.948699+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/enums.ts

## Purpose
Re-exports two runtime enum constants from the generated API (`@api`) so the webhooks module's templates can branch on them. A `.vue` file may not import `@api` directly, so this file acts as the module's access point for these enums, one export at a time.

## Key elements
- `WebhookDeliveryStatus`: the webhook delivery states. The delivery log's status filter uses it and is closed to this set in the URL.
- `WebhookSubscriptionSortItem`: the sort options for the subscriptions list.

## Relationships
- `src/modules/webhooks/index.ts`: the module barrel publishes these exports, so siblings read them from `@/modules/webhooks`.
- `src/modules/webhooks/components/WebhookDeliveriesFilters.vue` and `src/modules/webhooks/views/WebhookDeliveries.vue`: neighbors on the delivery-log side, which the module doc ties to `WebhookDeliveryStatus`.
- `src/modules/webhooks/views/WebhooksList.vue`: the subscriptions list view, which the module doc ties to `WebhookSubscriptionSortItem`.

## Notes
- This file contains no logic of its own, only the re-export from `@api`.
- Consumers should import from the `@/modules/webhooks` barrel, not from this file or `@api`.
