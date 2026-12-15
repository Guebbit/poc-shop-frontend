---
source: src/modules/api-keys/schemas.ts
source_sha256: d7b64fbec1ef2aaa4a849210151418afa480e0dfea6f6438aa1744575bcb6c5a
context_sha256: 73e301c923a9ec8068597172395230f50d22257064a9f18cf774ef0ae65df76f
generated_at: 2026-12-14T10:44:04.219754+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/schemas.ts

## Purpose
Defines the Zod validation schema for the "mint a credential" (create API key) form. Error messages are i18n thunks, so they are translated when validation runs, not when the schema is defined, and they follow the active locale.

## Key elements
- `apiKeyCreateSchema` (exported): `z.object` with three fields:
  - `name`: required string, at least 1 character, at most `createApiKeyBodyNameMax`.
  - `permissions`: array of strings with at least one entry.
  - `expiresAt`: required string that must parse to a moment later than `Date.now()`.
- `apiKeyNameSchema`, `apiKeyPermissionsSchema`, `apiKeyExpiresAtSchema` (module-private): the per-field schemas. Each uses `error: () => translate('api-keys-form.…')` for its messages.

## Relationships
- Imports `translate` from `@/i18n` for all error messages.
- Imports `createApiKeyBodyNameMax` from `@api/schemas`, so the name length limit comes from the API contract instead of being repeated here.
- `src/modules/api-keys/views/ApiKeyCreate.vue` is the form that uses this schema.
- `src/modules/api-keys/tests/schemas.spec.ts` and `src/modules/api-keys/tests/schemas-i18n.spec.ts` test the validation rules and the localized messages.

## Notes
- The expiry is required on purpose: the comments say a credential that never expires is never rotated.
- The form only rejects past dates. The upper limit on expiry is enforced by the server, which publishes it as `maxExpiresAt` and answers 422 on the field for a date beyond it. A past date also gets a server 422, and the client check just avoids the round trip.
- The past-date check runs `Date.now()` each time the schema is parsed, so the result depends on when validation happens.
- Message keys are in the `api-keys-form.*` namespace: `name-required`, `name-too-long`, `permissions-required`, `expires-at-required` and `expires-at-past`.
