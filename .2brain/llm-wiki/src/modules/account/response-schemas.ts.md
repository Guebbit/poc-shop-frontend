---
source: src/modules/account/response-schemas.ts
generated_at: 2026-12-19T11:09:57.209827+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/response-schemas.ts

## Purpose
Declares the response-schema rows for the `account` backend module. Each row is an operation that the generated route table (the `rest.generated/routes.ts` file under `contracts/`, built from `openapi.yaml`'s `x-module` stamps) attributes to `account`. These rows drive response-envelope contract validation for the endpoints this module calls.

## Key elements
- `accountResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['account'])`, which selects the routes attributed to `account` and pairs them with their schemas from `@api/schemas`.

## Relationships
- Imports `* as schemas` from `@api/schemas`, the schema collection that is passed into `routesForModules`.
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. The `ResponseSchemaRoute` docblock there states the two rules every row obeys.
- It is registered through the module manifest. The manifest itself is not shown in this file, and no graph neighbors are listed.

## Notes
- Enabling the domain turns its contract validation on, and deleting the module folder turns it off.
- The four boot-path calls in `infrastructure/session.ts` (referenced by the source docblock; not confirmed as a path in this repo) are deliberately excluded from this list. See `SESSION_AND_BOOT_SCHEMA_NAMES` in `response-schema-map.ts`.
- The rows are derived rather than hand-written. Changes to which operations belong to `account` come from the `x-module` stamps in `openapi.yaml` and the generated route table.
