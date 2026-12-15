---
source: src/modules/locales/response-schemas.ts
generated_at: 2026-12-14T11:25:07.622110+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/response-schemas.ts

## Purpose
Declares the response-envelope schema rows for every API operation attributed to the backend `locales` module. The rows come from a generated route table (`contracts/rest.generated/routes.ts`, built from `openapi.yaml`'s `x-module` stamps), as named in the file's own docblock. They let the HTTP layer validate responses for locales endpoints.

## Key elements
- `localesResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['locales'])`, with `schemas` imported from `@api/schemas`.

## Relationships
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. The type's docblock defines the two rules every row obeys.
- Imports the `schemas` namespace from `@api/schemas`, which supplies the schema definitions that `routesForModules` filters.
- The graph lists no neighbors. The file's own comment says it is registered through the module manifest, but the registration code is not shown here.

## Notes
- Registration through the module manifest means enabling the locales domain turns its contract validation on. Deleting the module folder turns it off.
- The i18n boot path's four reads are deliberately excluded from this list. They are covered by `SESSION_AND_BOOT_SCHEMA_NAMES` in `response-schema-map.ts`.
- The rows are derived from the generated table, so changes to `x-module` stamps in `openapi.yaml` change this list without any edit to this file.
