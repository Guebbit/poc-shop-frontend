---
source: src/modules/shop-tasks/response-schemas.ts
source_sha256: 791b4353e86bea8182857f3449175c173602fd70e12b56c30a1cb542548a75fe
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:41:43.719549+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/response-schemas.ts

## Purpose
Declares the response-schema rows for the `shop-tasks` backend module. These rows cover every operation that a generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to `shop-tasks`. The file selects those rows from the shared schemas and exports them for the HTTP infrastructure to use.

## Key elements
- `shopTasksResponseSchemas: ResponseSchemaRoute[]` is the module's only export. It is built by calling `routesForModules(schemas, ['shop-tasks'])`, which returns the response-envelope schemas for the shop-tasks endpoints.

## Relationships
The graph lists no neighbors, but the file's imports show these dependencies:
- `@api/schemas` is imported as a namespace (`schemas`) and passed to `routesForModules` as the schema source.
- `@/infrastructure/http/response-schema-map` provides `routesForModules` and the `ResponseSchemaRoute` type.

## Notes
- The module docblock points to `ResponseSchemaRoute`'s own docblock for the two rules every row follows. Those rules are not repeated in this file.
- To change which operations are included, change the `x-module` stamps in `openapi.yaml`. The module name `'shop-tasks'` is the only filter here.
