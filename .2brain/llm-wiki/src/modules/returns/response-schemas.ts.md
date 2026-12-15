---
source: src/modules/returns/response-schemas.ts
source_sha256: 126a351398fcd6f2e96020b3786f53edcc1162c355de950ec272d99a00016514
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:36:20.672231+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/response-schemas.ts

## Purpose
Declares the response-envelope schemas for every REST operation attributed to the `returns` backend module. The attribution comes from a generated route table, which is built from `x-module` stamps in `openapi.yaml`. It lets the module's contract validation be switched on or off with the module itself.

## Key elements
- `returnsResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['returns'])`, which selects the `returns` module's routes from the `@api/schemas` namespace.

## Relationships
- Imports `* as schemas` from `@api/schemas`, the source of the schema definitions.
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. The `ResponseSchemaRoute` docblock there states the two rules every row obeys.
- The docblock says the export is registered through the module manifest. The manifest isn't in this file, so the registration code isn't shown here.

## Notes
- The file contains no hand-written rows. The list is derived from the generated route table and `openapi.yaml`'s `x-module` stamps, so changing which operations belong to `returns` means changing those stamps, not this file.
- Per the docblock, enabling the domain turns its contract validation on, and deleting the module folder turns it off.
