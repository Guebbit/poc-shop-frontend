---
source: src/modules/delivery/response-schemas.ts
source_sha256: d791298abc05fc505effd8a2278fc23bcad6e0150f8ec62667ea222232623f1d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T11:10:51.982751+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/response-schemas.ts

## Purpose
Declares the response-schema rows for the `delivery` backend module. It collects every operation that the generated route table (derived from `openapi.yaml`'s `x-module` stamps) attributes to `delivery`, so that response-envelope validation can run for the endpoints this module calls.

## Key elements
- `deliveryResponseSchemas: ResponseSchemaRoute[]` — the module's only export. It is built by calling `routesForModules(schemas, ['delivery'])`, which selects the routes stamped for `delivery` and pairs them with the matching schemas from `@api/schemas`.

## Relationships
The dependency graph lists no neighbors, but the file imports from two places:
- `@api/schemas` — the schema collection passed to `routesForModules`.
- `@/infrastructure/http/response-schema-map` — provides the `routesForModules` helper and the `ResponseSchemaRoute` type. The type's docblock defines the two rules every row obeys.

Per the file's docblock, the module manifest registers `deliveryResponseSchemas`. This registration is not visible in this file.

## Notes
- Registration through the manifest ties validation to the module's presence. Enabling the domain turns its contract validation on, and deleting the folder turns it off.
- The row list is derived rather than hand-written. Changes to a route's `x-module` stamp in `openapi.yaml`, followed by regeneration, change which routes appear here.
