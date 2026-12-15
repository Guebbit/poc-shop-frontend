---
source: src/modules/webhooks/schemas.ts
source_sha256: 913d23a5b4d3a71b52024970b3904ae1547f74f8fa309ecd744939c76c370434
context_sha256: 57bf2ff3253da00f7af824c4e2cf27f8433ee56ebc7930439d9a01dc77b81a60
generated_at: 2026-12-14T13:14:30.391831+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/schemas.ts

## Purpose
Zod validation schemas for the webhook subscription form. Error messages are i18n thunks (`error: () => translate(...)`), so they resolve at parse time, not when the schema is defined. Where the API contract exposes bounds, the schemas reuse the generated constants from `@api/schemas`.

## Key elements
- `webhookCreateSchema` (exported): a `z.object` with these fields:
  - `url`: required.
  - `description`: optional string with a max length.
  - `eventTypes`: required.
- `webhookEditSchema` (exported): an alias of `webhookCreateSchema`.
- `webhookUrlSchema` (module-private):
  - `z.url()` with a max length from `createWebhookSubscriptionBodyUrlMax`.
  - A regex from `createWebhookSubscriptionBodyUrlRegExp` that enforces `https://`.
  - Separate i18n messages for invalid, too-long and not-https.
- `webhookEventTypesSchema` (module-private): an array of strings with an inline `.min(1)`. Both the type error and the minimum error use `webhooks-form.event-types-required`.

## Relationships
- Imports `createWebhookSubscriptionBodyDescriptionMax`, `createWebhookSubscriptionBodyUrlMax` and `createWebhookSubscriptionBodyUrlRegExp` from `@api/schemas`, the generated API contract constants.
- Imports `translate` from `@/i18n` for all error messages.
- `src/modules/webhooks/views/WebhookCreate.vue` and `src/modules/webhooks/views/WebhookEdit.vue` are the neighboring form views that sit alongside these schemas in the dependency graph.
- `src/modules/webhooks/tests/schemas.spec.ts` and `src/modules/webhooks/tests/schemas-i18n.spec.ts` are the neighboring specs, presumably covering validation behavior and i18n message resolution.

## Notes
- There is no `enabled` field. A subscription is always created enabled, and enable/disable are separate actions.
- Create and edit share one schema because the contract uses the same URL regex for both. The create-named `@api/schemas` constants are reused for edit.
- The `https://` check is client-side only. The backend re-validates against the resolved IP on every delivery.
- The `eventTypes` minimum of 1 is hardcoded because the generated bodies have no constant for it.
