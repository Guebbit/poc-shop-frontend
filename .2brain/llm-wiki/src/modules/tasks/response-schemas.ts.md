---
source: src/modules/tasks/response-schemas.ts
source_sha256: 6160c93045c60f3d9ed92e856bcef876bc59980bdd18fe1179552618a5197c68
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:59:19.526640+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/response-schemas.ts

## Purpose
Declares the response-schema rows for the `tasks` backend module. These are the entries that the generated route table, derived from `openapi.yaml`'s `x-module` stamps, attributes to `tasks`. They give the HTTP layer response-envelope schemas to validate every tasks endpoint this module calls.

## Key elements
- `tasksResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['tasks'])`, which selects the routes stamped `tasks` and pairs them with the schemas from `@api/schemas`.

## Relationships
- Imports `* as schemas` from `@api/schemas`, the schema set passed to the helper.
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. That module also holds the two rules every row obeys, which are documented on `ResponseSchemaRoute`.
- The module manifest registers `tasksResponseSchemas`. No importer is visible in this file.

## Notes
- Registration goes through the module manifest. Enabling the tasks domain turns its contract validation on, and deleting the folder turns it off.
- The rows come from the generated table, not from a hand-written list. Changing which operations belong to `tasks` means changing the `x-module` stamps in `openapi.yaml` and regenerating.
