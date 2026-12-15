---
source: src/modules/cart/response-schemas.ts
source_sha256: ea0e3e35b93461904a4a82679c975730c8d0e5a75d919726df4330c914c431ad
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:52:35.519984+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/response-schemas.ts

## Purpose
Declares the response-schema rows for the `cart` backend module. These are the entries for every operation that the generated route table (built from `openapi.yaml`'s `x-module` stamps) attributes to `cart`. They are used to validate cart response envelopes.

## Key elements
- `cartResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['cart'])`, where `schemas` is the full `@api/schemas` namespace. The result contains only the routes stamped as belonging to `cart`.

## Relationships
The graph lists no neighbors, but the file's imports show these dependencies:
- `@api/schemas` supplies the schema namespace that is filtered down to cart.
- `@/infrastructure/http/response-schema-map` supplies the `routesForModules` helper and the `ResponseSchemaRoute` type. The type's own docblock holds the two rules every row obeys.
- The docblock says the export is registered through the cart module manifest. The manifest is not shown here.

## Notes
- Registration through the manifest ties validation to the module. Enabling the domain turns cart contract validation on, and deleting the module folder turns it off.
- The rows come from the generated route table, so the module's route membership is not hand-maintained in this file.
