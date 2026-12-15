---
source: src/modules/addresses/response-schemas.ts
source_sha256: ec52d4b19bd98eca1ce6e98e329e446ec59fdb3ee7bf949ec8b9715ea8fad7d7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:39:05.422271+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/response-schemas.ts

## Purpose
Declares the response-schema rows for the `addresses` backend module. It collects every operation that the generated route table (built from `openapi.yaml`'s `x-module` stamps) attributes to `addresses`, so that responses from address-book endpoints can be validated against their contract schemas.

## Key elements
- `addressesResponseSchemas: ResponseSchemaRoute[]` — the module's only export. It is built by calling `routesForModules(schemas, ['addresses'])`, which selects the rows for the `addresses` module from the `@api/schemas` namespace.

## Relationships
- `@api/schemas` — supplies the schema namespace that is passed to `routesForModules`.
- `@/infrastructure/http/response-schema-map` — provides `routesForModules` (the builder) and the `ResponseSchemaRoute` type. The docblock points to `ResponseSchemaRoute` for the two rules every row obeys.
- The module manifest registers this export. No dependency-graph neighbors are listed.

## Notes
- Registration through the manifest is what ties validation to the module: enabling the domain turns its contract validation on, and deleting the module folder turns it off.
- The rows are not written by hand. Membership is determined by the `x-module: addresses` stamps in `openapi.yaml` via the generated routes table, so changing which operations are covered means changing the spec, not this file.
