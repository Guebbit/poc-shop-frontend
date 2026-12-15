---
source: src/modules/stock-alerts/response-schemas.ts
source_sha256: 6d0cb5f20de08bf6d96059eae96b7607f2d5380484b603baa01c66fa442e2b57
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:56:19.653954+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/response-schemas.ts

## Purpose
Declares the response-schema rows for the `stock-alerts` backend module. It collects every operation that the generated route table (from `openapi.yaml`'s `x-module` stamps) attributes to `stock-alerts`. These rows are used for contract validation of the module's API responses.

## Key elements
- **`stockAlertsResponseSchemas`** (`ResponseSchemaRoute[]`): the file's only export. It is built by calling `routesForModules(schemas, ['stock-alerts'])`. That call selects the routes stamped for the `stock-alerts` module and pairs them with the generated schemas from `@api/schemas`.

## Relationships
- Imports `* as schemas` from `@api/schemas`, the generated response schemas.
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. That module also holds the two rules every row obeys, in `ResponseSchemaRoute`'s docblock.
- The file's docblock says the array is registered through the module manifest. The manifest itself is not shown here, so this page does not describe how it wires the array in.

## Notes
- The docblock says the module owns its contract validation. Enabling the domain turns validation on, and deleting the module folder turns it off.
- The rows are derived, not hand-written. To change which operations appear, change the `x-module` stamps in `openapi.yaml` and regenerate. Editing this file is not the way to do it.
