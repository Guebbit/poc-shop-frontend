---
source: src/modules/locales/response-schemas.ts
generated_at: 2026-12-19T11:27:26.781275+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/response-schemas.ts

## Purpose
Declares the response-envelope schema rows for every API operation attributed to the backend `locales` module. The rows are derived from the generated route table (built from `openapi.yaml`'s `x-module` stamps). The schemas are used for contract validation of responses.

## Key elements
- `localesResponseSchemas: ResponseSchemaRoute[]` is the module's only export. It is built by calling `routesForModules(schemas, ['locales'])`, which selects the routes stamped with the `locales` module and pairs them with the matching schemas from `@api/schemas`.

## Relationships
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. That file's `ResponseSchemaRoute` docblock states the two rules every row obeys.
- Imports `* as schemas` from `@api/schemas`, the schema collection that `routesForModules` draws on.
- Is registered through the module manifest, which is not part of this file. The dependency graph shows no direct neighbors.

## Notes
- Enabling the locales domain turns its contract validation on. Deleting the module folder turns it off.
- The i18n boot path's four reads are deliberately excluded from this list. They are covered by `SESSION_AND_BOOT_SCHEMA_NAMES` in `response-schema-map.ts`.
- The list is generated from the route table (`contracts/rest.generated/routes.ts`), so edit `openapi.yaml` and regenerate instead of adding rows here by hand.
