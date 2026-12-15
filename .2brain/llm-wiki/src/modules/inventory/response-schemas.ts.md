---
source: src/modules/inventory/response-schemas.ts
source_sha256: b5a4883e7f829cd94aa3af2cc60e980a163706742ee40f908f7ae400a425569b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T11:17:05.519079+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/response-schemas.ts

## Purpose
Declares the response-schema rows for the `inventory` backend module. These rows cover every operation that the generated route table (derived from `openapi.yaml`'s `x-module` stamps) attributes to `inventory`. They drive contract validation of inventory API responses.

## Key elements
- `inventoryResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['inventory'])`, which selects the `inventory` routes and pairs them with the generated schemas from `@api/schemas`.

## Relationships
- `@api/schemas` supplies the generated schema collection that is passed in.
- `@/infrastructure/http/response-schema-map` supplies `routesForModules` and the `ResponseSchemaRoute` type. The type's docblock defines the two rules every row obeys.
- The module manifest registers `inventoryResponseSchemas`. Enabling the domain turns its contract validation on, and deleting the module folder turns it off.

## Notes
- The file has no hand-written rows. Its contents follow the `x-module: inventory` stamps in `openapi.yaml` and the generated routes table.
- To change which operations are covered, change the OpenAPI `x-module` stamps and regenerate. Don't edit this file.
