---
source: src/modules/notes/response-schemas.ts
source_sha256: 07b2f11ac076699f92bc259882e40a93919ae3827f4ed1ba23e2b8e8d3ca4496
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T11:33:31.061739+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/response-schemas.ts

## Purpose
Declares the response-envelope schemas for the `notes` backend module. It builds the list of response-schema rows for every `note` operation from the generated API schemas, so the module doesn't need a line per route. Registering it through the module manifest means enabling the domain turns its contract validation on, and deleting the module folder turns it off.

## Key elements
- `noteResponseSchemas: ResponseSchemaRoute[]`: the file's only export. It is the result of `routesForModules(schemas, ['notes'])`, which selects the operations the generated table attributes to the `notes` module.

## Relationships
- Imports `* as schemas` from `@api/schemas`, the generated API schemas, as the source table.
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. The helper does the filtering, and `ResponseSchemaRoute`'s docblock states the two rules every row obeys.
- Per its comments, the module manifest registers this export. The manifest isn't shown here.

## Notes
- The file has no per-route logic. Which routes are included depends on the generated table's attribution of operations to the `notes` module.
- Each module has a file of this shape, and the module name passed to `routesForModules` (`'notes'`) is what scopes the rows.
