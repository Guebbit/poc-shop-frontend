---
source: src/modules/tax-rules/response-schemas.ts
source_sha256: 3f903ac1b8855e6d12d28c534e2327bea57a9b7910a342f6cc401ee33cd8bef2
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:50:39.492652+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/response-schemas.ts

## Purpose
Declares the response-schema rows for every API operation attributed to the `tax-rules` backend module. The rows come from the generated route table, which is built from `openapi.yaml`'s `x-module` stamps. They let the HTTP layer validate response envelopes for this domain.

## Key elements
- `taxRulesResponseSchemas: ResponseSchemaRoute[]` is the only export. It is built by calling `routesForModules(schemas, ['tax-rules'])`, where `schemas` is the `@api/schemas` namespace. The result holds the rows for the `tax-rules` module.

## Relationships
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. The `ResponseSchemaRoute` docblock there states the two rules every row obeys.
- Imports all schemas from `@api/schemas` as a namespace and passes them to `routesForModules`.
- Per its docblock, the export is registered through the module manifest. No graph neighbors are listed, and the manifest is not visible in this file.

## Notes
- Enabling the domain turns its contract validation on, and deleting the module folder turns it off. The docblock describes this behavior.
- The module list is filtered by the `'tax-rules'` string. That string must match the `x-module` stamp in `openapi.yaml`.
