---
source: src/modules/wishlist/response-schemas.ts
source_sha256: aaf2f3064859b16a6722e3f70149fcd9342b0dd64720e316473a58d7364c4c40
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:21:32.093977+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/response-schemas.ts

## Purpose
Declares the response-envelope schemas for every API operation attributed to the `wishlist` backend. It builds that list from the generated route table (derived from `openapi.yaml`'s `x-module` stamps). This lets the module's contract validation be switched on or off with the module itself.

## Key elements
- `wishlistResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It calls `routesForModules(schemas, ['wishlist'])` to select the wishlist rows, using the generated `schemas` from `@api/schemas`.

## Relationships
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. The docblock refers to `ResponseSchemaRoute` for the two rules every row obeys.
- Imports all schemas as `schemas` from `@api/schemas`.
- The docblock says the export is registered through the module manifest. The manifest is not visible here.

## Notes
- No rows are written by hand. Which operations appear depends on the `x-module: wishlist` stamps in `openapi.yaml`.
- Per the docblock, enabling the domain turns its contract validation on, and deleting the module folder turns it off.
