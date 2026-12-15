---
source: src/modules/api-keys/enums.ts
source_sha256: 5453015fbe10580119f7654ee95f67b528de9d5f2ad18312659aa90c86c66590
context_sha256: 3ddb3ba8fd12d47b702697bfb9a801eeb8ba92adb2c2ff71223049e069af5c10
generated_at: 2026-12-14T10:43:28.549401+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/enums.ts

## Purpose
Exposes the runtime enum constants that the api-keys module's templates branch on. A `.vue` file may not import `@api` directly, so this file re-exports each enum one at a time from the generated API. It currently covers the sort used by the credentials list.

## Key elements
- `ApiKeySortItem`: re-exported from `@api`. It is the sort enum for the credentials list.

## Relationships
- `src/modules/api-keys/index.ts`: the module barrel publishes these enums. Siblings read them from `@/modules/api-keys` instead of importing this file or `@api`.
- `src/modules/api-keys/views/ApiKeysList.vue`: a view in the same module, which presumably consumes `ApiKeySortItem` through the barrel for its sorting.

## Notes
- This file contains only re-exports and no logic. New runtime enums needed by templates should be added here one at a time.
