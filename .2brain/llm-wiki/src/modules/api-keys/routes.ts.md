---
source: src/modules/api-keys/routes.ts
source_sha256: fa03a84a912b43e0d9472819f520d1f009d57ff5d7ebccae093a15625f0ce756
context_sha256: 680544f9260935364db11836cd88b802bad506ed4db0af2ae20ad31f299270b1
generated_at: 2026-12-14T10:43:54.284892+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/routes.ts

## Purpose
Defines the route table for the api-keys module. It has two screens: a list page and a create ("mint") page. There is no edit route because a credential's name, permissions and expiry are fixed at mint time. There is no detail route because every field fits in a list row.

## Key elements
- **Default export**: an array of `RouteRecordRaw` records, checked with `satisfies RouteRecordRaw[]`.
  - `ApiKeysList` at `api-keys`:
    - Requires `access: 'auth'` and `can: ['read', 'ApiKey']`.
    - Title key is `api-keys-list-page.page-title`.
    - Lazy-loads `src/modules/api-keys/views/ApiKeysList.vue`.
  - `ApiKeyCreate` at `api-keys/create`:
    - Requires `access: 'auth'` and `can: ['create', 'ApiKey']`.
    - Title key is `api-key-create-page.page-title`.
    - Lazy-loads `src/modules/api-keys/views/ApiKeyCreate.vue`.

## Relationships
- `src/modules/api-keys/module.ts` is the module entry point. The file's doc comment says these routes are "mounted under the app's module registry".
- `src/modules/api-keys/tests/routes.spec.ts` is the spec for this route table.

## Notes
- Route paths are relative (no leading `/`), so they are meant to be nested under a parent route.
- Authorization is declared in `meta`. `access` sets the auth requirement and `can` is an `[action, subject]` pair. Something outside this file must read these values to enforce them.
- `meta.title` holds i18n keys, not literal text.
- Both views are loaded with dynamic `import()`, so each is code-split.
