---
source: src/modules/webhooks/index.ts
source_sha256: 28bb3c32d00416eb7eb8877612193f1f0cc1a105271ed4dca99fc2cf397c6661
context_sha256: 3e3dbdc8bcd2fb09c4bb76055845579cda677ba3dedc7084c720b19e46a8d9f8
generated_at: 2026-12-14T13:13:33.782520+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/index.ts

## Purpose
Public barrel for the webhooks module. It re-exports everything a sibling module is allowed to import, so consumers have one entry point and don't reach into the module's internals.

## Key elements
- `export *` from `./enums`, `./types`: the module's enums and types.
- `export *` from `./store` and `./badge-store`: the module's stores.
- `export *` from `./domain/event-options` and `./domain/subscription-status`: domain helpers.
- `export *` from `./composables/use-auto-disabled-badge`: the auto-disabled badge composable.
- `SubscriptionStatusChip`: the default export of `src/modules/webhooks/components/SubscriptionStatusChip.vue`, re-exported as a named export.
- `WebhookDeliveriesFilters`: the default export of `src/modules/webhooks/components/WebhookDeliveriesFilters.vue`, re-exported as a named export.

## Relationships
Every neighbor listed is re-exported from this file:
- `src/modules/webhooks/enums.ts`, `src/modules/webhooks/types.ts`, `src/modules/webhooks/store.ts`, `src/modules/webhooks/badge-store.ts`
- `src/modules/webhooks/domain/event-options.ts`, `src/modules/webhooks/domain/subscription-status.ts`
- `src/modules/webhooks/composables/use-auto-disabled-badge.ts`
- `src/modules/webhooks/components/SubscriptionStatusChip.vue`, `src/modules/webhooks/components/WebhookDeliveriesFilters.vue`

The file contains no logic of its own.

## Notes
- Exporting something that nobody imports yet is allowed on purpose. A missing export would push the next author to copy the logic.
- The header comment lists what is never published:
  - views, routes, the manifest, `response-schemas.ts` and locales
  - `schemas.ts`, unless a sibling imports it
- `schemas.ts` is kept out because it pulls the generated Zod contract into the entry chunk. `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets that chunk.
- The rule behind the barrel is documented in `docs/understand/strategic-ddd.md` §5.
- Because the file uses `export *`, any new export added to one of the re-exported files becomes public automatically.
