---
source: src/modules/shop/response-schemas.ts
source_sha256: f2d59359e1395c4798a7cb1cb76f704f93d2dc3d8b9036b6fd6f9f221fe5966a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:43:58.250061+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/response-schemas.ts

## Purpose
Declares the response-schema rows for the `shop` module. Its only operation is `GET /shop`, which the generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to the `shop` backend. The rows are used to validate response envelopes.

## Key elements
- `shopResponseSchemas: ResponseSchemaRoute[]` is the module's only export. It is built by calling `routesForModules(schemas, ['shop'])`, which selects the routes stamped for the `shop` module from the `@api/schemas` namespace.

## Relationships
- Imports `* as schemas` from `@api/schemas`, which supplies the schema definitions.
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. That module does the filtering by module name.
- The doc comment says the export is registered through the module manifest. The manifest isn't part of this file, and no graph neighbors are listed.

## Notes
- Registration goes through the module manifest. Deleting the `shop` folder therefore also turns off response validation for these routes.
- The route set comes from the generated table and the `x-module` stamps in `openapi.yaml`. Nothing is listed by hand here, so changing which operations belong to `shop` means editing the OpenAPI spec, not this file.
