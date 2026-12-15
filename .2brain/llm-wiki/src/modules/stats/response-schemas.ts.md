---
source: src/modules/stats/response-schemas.ts
source_sha256: 8ede0a9f16db6df22069e3ca762da28956b6fda8ba8f656aef7209d24a997671
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:52:13.394911+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/response-schemas.ts

## Purpose
Declares the response-envelope schema rows for the `stats` backend module. It selects every operation that the generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to `stats`. This lets the HTTP layer validate stats responses against the contract.

## Key elements
- `statsResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built with `routesForModules(schemas, ['stats'])`, which filters the schema set down to the `stats` module's routes.

## Relationships
- `@api/schemas`: supplies the full set of schemas (imported as `schemas`) that is passed to `routesForModules`.
- `@/infrastructure/http/response-schema-map`: provides `routesForModules` (the builder) and the `ResponseSchemaRoute` type. The type's docblock defines the two rules every row obeys.
- The module manifest registers `statsResponseSchemas`. No manifest file is shown here.

## Notes
- The rows are not written by hand. They come from the module-to-route attribution in the generated table, so changing which operations belong to `stats` means changing the `x-module` stamps in `openapi.yaml`, not editing this file.
- Contract validation is tied to the module. Enabling the domain turns validation on, and deleting the module folder turns it off.
