---
source: src/modules/api-keys/tests/schemas.spec.ts
source_sha256: e4f59a872abb12cfd1d008a35207f8c87a040a812defb51adada9b57931115e7
context_sha256: f5e8f17afe6c2c683e49f989fe34e51d76388224d19c8727fdc28707485a3007
generated_at: 2026-12-14T10:45:57.216307+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/schemas.spec.ts

## Purpose
Vitest unit tests for `apiKeyCreateSchema`, the validation schema behind the API-key "mint" form (name, permissions, expiry). It covers the validation rules only. Per the module comment, the error messages themselves are tested in `schemas-i18n.spec.ts`.

## Key elements
- `validCredential` — a baseline passing payload (`name: 'CI integration'`, `permissions: ['products.read']`, `expiresAt` one day in the future as an ISO string). Tests override a single field to isolate one rule.
- `describe('apiKeyCreateSchema')` — uses `safeParse(...).success` and asserts only a boolean outcome. The cases:
  - Accepts the minimal valid credential.
  - Requires an expiry: both an omitted `expiresAt` and an empty string `''` are rejected.
  - Rejects an empty `name`.
  - Rejects a 201-character `name` and accepts exactly 200 characters (the boundary).
  - Rejects an empty `permissions` array and accepts more than one permission.
  - Rejects an `expiresAt` 60 seconds in the past.

## Relationships
- Imports `apiKeyCreateSchema` from `src/modules/api-keys/schemas.ts`, the only module under test. It is exercised directly with no mocks.

## Notes
- The 200-character name limit is described in the test titles as "contract-declared". The value is hard-coded here, so it must be kept in sync with the schema or contract.
- The expiry tests compute times from `Date.now()` at module load and at test time. The future and past expiry checks are relative to the current time, not fixed dates.
- A comment in the test states that a credential that never expires is never rotated, which is why the expiry is mandatory.
