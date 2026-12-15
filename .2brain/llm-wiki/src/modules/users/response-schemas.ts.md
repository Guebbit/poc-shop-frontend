---
source: src/modules/users/response-schemas.ts
source_sha256: 4e824097a2c23ccf3278edbc5c1058684b3cb0e0698146ac38d6b2d4fe37da15
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:06:03.049802+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/response-schemas.ts

## Purpose
Declares the response-envelope schema rows for the `users` backend module. It covers every operation that the generated route table (generated from `openapi.yaml`'s `x-module` stamps) attributes to `users`. The module manifest registers these rows, so enabling the domain turns its contract validation on and deleting the folder turns it off.

## Key elements
- `usersResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built with `routesForModules(schemas, ['users'])`, which selects the rows belonging to the `users` module from the shared `@api/schemas`.

## Relationships
- `@api/schemas` supplies the schema definitions, imported as a namespace and passed to `routesForModules`.
- `@/infrastructure/http/response-schema-map` supplies the `routesForModules` helper and the `ResponseSchemaRoute` type. The docblock points to `ResponseSchemaRoute`'s own docblock for the two rules every row obeys.
- The module manifest consumes `usersResponseSchemas`. The manifest isn't in the listed graph neighbors, so this comes from the file's docblock.

## Notes
- The file contains no hand-written routes. Which rows `users` gets depends on the `x-module` stamps in `openapi.yaml` and the generated table.
