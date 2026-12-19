---
source: src/modules/payments/response-schemas.ts
source_sha256: 8b003101087ad0e382d7356aee10c0879bcc82a1ec8209623672b02192df3099
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:36:02.681089+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/response-schemas.ts

## Purpose
Declares the response-schema rows for the `payments` backend module. These rows tell the HTTP layer which response-envelope schema to validate against for each payments operation. The operations come from the generated route table, which is built from `openapi.yaml` `x-module` stamps.

## Key elements
- `paymentsResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['payments'])`. That call selects every operation attributed to the `payments` module and pairs it with its schema from `@api/schemas`.

## Relationships
The graph lists no neighbors, so these are the file's visible imports only:
- `@api/schemas` supplies the schema definitions, imported as a namespace.
- `@/infrastructure/http/response-schema-map` supplies `routesForModules` and the `ResponseSchemaRoute` type. The type's docblock states the two rules every row obeys.
- The module manifest registers `paymentsResponseSchemas`. The file's docblock says this is how it gets wired in, but the manifest isn't shown here.

## Notes
- Enabling the payments module turns its contract validation on. Deleting the module folder turns it off. Nothing is registered globally.
- The module name is the string `'payments'`. It has to match the `x-module` stamp in `openapi.yaml`, because that stamp decides which operations are included.
