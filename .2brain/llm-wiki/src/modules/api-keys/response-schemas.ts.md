---
source: src/modules/api-keys/response-schemas.ts
source_sha256: fa23b85706ee6f5185a7376daba38f39c468b32ae61552289c79e94c78e51bff
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:19:26.616886+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/response-schemas.ts

## Purpose
Declares the response-schema rows for the `api-keys` backend module. It selects, from the generated schemas, every operation that the generated route table attributes to `api-keys` (the table is derived from `openapi.yaml`'s `x-module` stamps). The result is the list used for response-envelope contract validation of this module's endpoints.

## Key elements
- `apiKeysResponseSchemas: ResponseSchemaRoute[]`: the module's only export. It is built by calling `routesForModules(schemas, ['api-keys'])`, which filters the schemas down to the routes stamped with the `api-keys` module.

## Relationships
- `@api/schemas`: imported as a namespace (`schemas`) and passed to `routesForModules` as the source of response schemas.
- `@/infrastructure/http/response-schema-map`: supplies the `routesForModules` helper and the `ResponseSchemaRoute` type. The docblock points to `ResponseSchemaRoute` for the two rules every row obeys.
- The module manifest registers `apiKeysResponseSchemas`. This is stated in the docblock. The manifest is not among the listed graph neighbors, so its code isn't shown here.

## Notes
- Validation is tied to the module's presence. Enabling the domain through the manifest turns its contract validation on, and deleting the module folder turns it off.
- The rows are derived, not hand-written. Which routes appear depends on the `x-module` stamps in `openapi.yaml` and the generated table.
