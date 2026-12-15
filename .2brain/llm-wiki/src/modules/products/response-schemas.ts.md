---
source: src/modules/products/response-schemas.ts
source_sha256: a7ee689f1f6f3f070bf4430ae635573f116e62d01d9b25af8b4156d85522a789
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:21:13.810379+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/response-schemas.ts

## Purpose
Declares the response-schema rows for the `products` backend module. It collects every operation that the generated route table (built from `openapi.yaml`'s `x-module` stamps) attributes to `products`, so the HTTP layer can validate response envelopes for those endpoints.

## Key elements
- `productsResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['products'])`, where `schemas` is the namespace import of `@api/schemas`.

## Relationships
- `@api/schemas` supplies the schema definitions passed to `routesForModules`.
- `@/infrastructure/http/response-schema-map` supplies `routesForModules` and the `ResponseSchemaRoute` type. The type's own docblock states the two rules every row obeys.
- The module manifest registers `productsResponseSchemas`. The file's docblock says enabling the domain turns its contract validation on, and deleting the module folder turns it off. The manifest itself isn't shown here.

## Notes
- The file contains no per-route logic. Which routes appear is decided by the generated table and its `x-module` stamps, and the `'products'` argument selects them.
