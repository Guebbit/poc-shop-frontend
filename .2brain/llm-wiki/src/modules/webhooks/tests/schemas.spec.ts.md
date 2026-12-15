---
source: src/modules/webhooks/tests/schemas.spec.ts
source_sha256: bd4958b5efed886c20aaac34d7d078a00b848bfde4433c12896f783e8e8570a5
context_sha256: 71abdb2524cb6f4d8c516a324c62b7d0ad471f7c80981bb295c6c790c1055a62
generated_at: 2026-12-14T13:16:50.281515+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/schemas.spec.ts

## Purpose
Vitest suite for the webhook subscription form rules in `src/modules/webhooks/schemas.ts`: URL and event-type validation, plus the description length bound. The file header says the error messages are covered separately in `schemas-i18n.spec.ts`. This file only tests the rules.

## Key elements
- `validSubscription`: a passing payload (`https://example.com/hook`, `eventTypes: ['note.published']`). Tests spread it and change one field.
- `describe('webhookCreateSchema')`: checks the create schema's behavior.
  - Accepts a minimal valid payload.
  - Accepts an optional `description`.
  - Rejects `'not-a-url'`, `'ftp://example.com'` and `''` as the `url`.
  - Rejects `http://example.com/hook` even though it is a syntactically valid URL, because only https is allowed.
  - Rejects an empty `eventTypes` array.
  - Accepts several event types, such as `note.published` and `user.erased`.
- `describe('webhookEditSchema')`: checks the edit schema.
  - Accepts the same fields as create.
  - Asserts that `webhookEditSchema.shape` has no `enabled` key, since toggling a subscription is not an edit.
- `describe('webhookCreateSchema description bound')`: rejects a `description` one character longer than `createWebhookSubscriptionBodyDescriptionMax`.

## Relationships
- Imports `webhookCreateSchema` and `webhookEditSchema` from `../schemas` (`src/modules/webhooks/schemas.ts`) and calls `safeParse` on them. The edit test also reads `.shape`.
- Imports `createWebhookSubscriptionBodyDescriptionMax` from `@api/schemas`. This is the API contract's maximum, so the test follows the contract instead of a hardcoded number.

## Notes
- Every test checks only `.success`, never the error content.
- The `url` cases use `it.each` with the `%o` formatter.
- The description bound is tested only on the create schema, not on the edit schema.
