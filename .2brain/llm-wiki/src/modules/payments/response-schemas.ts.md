---
source: src/modules/payments/response-schemas.ts
generated_at: 2026-12-14T12:12:09.942963+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/response-schemas.ts

## Purpose
Declares the response-schema rows for the `payments` backend module. These rows are the subset of the generated route table (built from `openapi.yaml`'s `x-module` stamps) that belongs to `payments`. The file's docblock names the table as `contracts/rest.generated/routes.ts`. They are used to validate response envelopes for the module's endpoints.

## Key elements
- `paymentsResponseSchemas: ResponseSchemaRoute[]`: the module's only export. It is built by calling `routesForModules(schemas, ['payments'])`, where `schemas` is the full `@api/schemas` namespace.

## Relationships
- `@api/schemas`: imported as a namespace and passed to `routesForModules` as the schema source.
- `@/infrastructure/http/response-schema-map`: provides `routesForModules`, which does the filtering, and the `ResponseSchemaRoute` type. That type's docblock states the two rules every row obeys.
- The module manifest registers `paymentsResponseSchemas`. The file's docblock says enabling the domain turns its contract validation on, and deleting the folder turns it off. The manifest file itself is not visible here.

## Notes
- The file has no hand-written rows. Which routes are included depends on the `x-module: payments` stamps in `openapi.yaml` and on the generated table.
- Adding or removing a payments endpoint should happen through the OpenAPI spec and regeneration, not by editing this file.
