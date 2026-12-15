---
source: src/modules/observability/response-schemas.ts
source_sha256: 8b5f658de4795e040a43d5df60bc9966504b545dfdeaabdc121a3a008f2f8fc7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T11:45:38.470297+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/response-schemas.ts

## Purpose
Declares the response-schema rows for the `observability` backend module. These are the operations that a generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to `observability`. The rows are used to validate admin endpoint response envelopes.

## Key elements
- `adminResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['observability'])`, which selects the routes stamped for the `observability` module and pairs them with the schemas from `@api/schemas`.

## Relationships
The dependency graph lists no neighbors. The imports show these interactions:
- `@api/schemas` supplies the schema definitions, imported as a namespace.
- `@/infrastructure/http/response-schema-map` supplies `routesForModules` and the `ResponseSchemaRoute` type. The type's docblock states the two rules every row obeys.
- The module manifest registers this export. Enabling the domain turns its contract validation on, and deleting the folder turns it off.

## Notes
- The file has no logic of its own. Which routes it includes is decided by the `x-module` stamps in `openapi.yaml` and the generated route table, not by anything in this file.
- The file's header comment refers to the generated table by a path, but this page does not verify that path.
