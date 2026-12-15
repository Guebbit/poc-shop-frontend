---
source: src/modules/api-keys/response-schemas.ts
generated_at: 2026-12-14T10:43:45.863841+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/response-schemas.ts

## Purpose
Declares the response-schema rows for the `api-keys` backend module. It collects every operation that the generated route table (`contracts/rest.generated/routes.ts`, derived from `openapi.yaml`'s `x-module` stamps) attributes to `api-keys`, so that response envelopes for those endpoints can be validated against their schemas.

## Key elements
- `apiKeysResponseSchemas: ResponseSchemaRoute[]` — the module's only export. It is built by calling `routesForModules(schemas, ['api-keys'])`, which filters the shared schemas down to routes owned by the `api-keys` module.

## Relationships
- `@api/schemas` — imported as the full `schemas` namespace and passed to `routesForModules` as the source of response schemas.
- `@/infrastructure/http/response-schema-map` — provides `routesForModules` (the builder) and the `ResponseSchemaRoute` type. That type's docblock states the two rules every row obeys.
- Module manifest — per the docblock, this export is registered through the manifest. No manifest file is shown in the provided content.

## Notes
- The list is derived, not hand-written. Which routes appear depends on the `x-module: api-keys` stamps in `openapi.yaml`, not on anything in this file.
- Contract validation for the domain is tied to the module's presence. Enabling the module turns it on, and deleting the module folder turns it off.
