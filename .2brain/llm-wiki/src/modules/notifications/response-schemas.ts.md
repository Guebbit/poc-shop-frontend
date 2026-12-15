---
source: src/modules/notifications/response-schemas.ts
source_sha256: 5e46e4f71b150048fe9782f14ac0f41b1eb7d6f5d00c976283a8a8b0a001ac97
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T11:41:17.821478+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/response-schemas.ts

## Purpose
Declares the response-schema rows for the `notifications` backend module. These are the operations that the generated route table (built from `openapi.yaml`'s `x-module` stamps) attributes to `notifications`. They are used for contract validation of the module's HTTP responses.

## Key elements
- `notificationsResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['notifications'])`. That call selects the routes stamped for `notifications` and pairs them with the matching schemas from `@api/schemas`.

## Relationships
- `@api/schemas`: supplies the schema collection passed to `routesForModules`.
- `@/infrastructure/http/response-schema-map`: provides the `routesForModules` helper and the `ResponseSchemaRoute` type. The type's docblock states the two rules every row obeys.
- The module manifest registers the exported array (per the file's docblock). The manifest isn't in the provided graph neighbors, so its exact location isn't shown here.

## Notes
- Validation is tied to the module's presence. Enabling the domain through the manifest turns its contract validation on, and deleting the module folder turns it off.
- The rows are derived, not hand-written. Which routes appear depends on the `x-module` stamps in `openapi.yaml` and the generated route table. Change those, not this file, to change coverage.
- The module name string `'notifications'` must match the `x-module` stamp value.
