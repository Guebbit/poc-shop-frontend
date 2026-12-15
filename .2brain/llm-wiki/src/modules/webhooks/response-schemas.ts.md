---
source: src/modules/webhooks/response-schemas.ts
source_sha256: e0ecfdde45c4c288b325e3ae5298b3521453b7b64ae5c353d9b31cf3c454310f
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:14:03.428778+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/response-schemas.ts

## Purpose
Declares the response-envelope schema rows for the `webhooks` backend module. It selects every operation that the generated route table attributes to `webhooks`, using the `x-module` stamps in `openapi.yaml`. Responses from those endpoints can then be validated against the generated schemas.

## Key elements
- `webhooksResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['webhooks'])`, which filters the routes to the `webhooks` module and pairs them with the schemas from `@api/schemas`.

## Relationships
- `@api/schemas` supplies the generated schemas, imported as a namespace and passed to `routesForModules`.
- `@/infrastructure/http/response-schema-map` provides `routesForModules` and the `ResponseSchemaRoute` type. The `ResponseSchemaRoute` docblock there states the two rules every row obeys.
- The file's docblock says the export is registered through the webhooks module manifest. The manifest itself isn't shown here.

## Notes
- The rows aren't hand-written. Adding or moving an operation in `openapi.yaml` (via its `x-module` stamp) changes what this list contains.
- Per the docblock, enabling the webhooks domain turns its contract validation on, and deleting the module folder turns it off.
