---
source: tests/unit/infrastructure/http/response-schema-map.spec.ts
source_sha256: baefccdc5b36166e265dec5ee7ce63b4100a5dc1d511cc7cbc947e9866b43c94
context_sha256: 446809fb383f4acda785e170cab94272920f3d08991c99cf9010b697c13ad584
generated_at: 2026-12-19T12:20:46.996024+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/response-schema-map.spec.ts

## Purpose
Unit tests for the route → response-schema lookup in `src/infrastructure/http/response-schema-map.ts`. That lookup lets `orvalMutator` validate a live response without being told which operation it serves. The spec guards two properties that are easy to break and hard to see in review: **anchoring** (every pattern is anchored at both ends) and **ordering** (`find()` returns the first match, so literal siblings must precede same-depth `{param}` rows). The mutator's own behaviour is covered elsewhere, in `http-validate-responses.spec.ts`.

## Key elements
- **`beforeEach(loadResponseSchemas(collectModuleResponseSchemas(enabledModules)))`**: installs the real module registry, as `src/main.ts` does, before every test. It runs per test because the `resolveResponseSchema` block swaps the rows. Without it, domain endpoints would resolve to `undefined` and the file would pass while testing nothing.
- **`schemaByName(name)`**: looks up a generated schema by export name from `@api/schemas`. It is used with string-only `it.each` tables, because serialising a Zod schema into a test title exhausts the worker heap.
- **`ID`**: a representative ObjectId substituted for every `{param}` placeholder.
- **`operationIdFromSchemaName`, `listSourceFiles`, `importClauseNames`, `importedApiFunctionNames`, `IMPORTED_API_FUNCTION_NAMES`, `isImportedByApp`**: scan non-test `.ts`/`.vue` files under `src/` for names imported from `@api`. They tell whether the app actually calls a schema's operation, and they also accept the `…WithMultipart` spelling.
- **`ROUTE_KEYS`**: `"METHOD pattern.source"` for each row of the generated `ROUTES`.
- **`SPEC_OPERATIONS`**: `[method, path, schemaName]` tuples built by parsing `openapi.yaml` with `yaml`. `{param}` is replaced by `ID`, and the schema name is `<OperationId>Response`.
- **`describe('routeSchemas table')`** tests:
  - Every OpenAPI operation resolves to some schema, so the failure message lists the unmapped ones.
  - Every `bodySchemaName` in `GENERATED_ROUTES` names a real export in `@api/schemas`. A canary asserts more than 40 routes name one.
  - `resolveRequestSchema('PATCH', '/account')` returns `UpdateAccountBody`, and `GET` returns `undefined`.
  - There are no duplicate method+pattern rows.
  - Each operation resolves to exactly its expected schema.
  - Each operation does not also claim `${path}/deeper` (trailing anchor) or `/prefixed${path}` (leading anchor).
  - Each id-bearing route rejects an empty id segment (`[^/]+`, not `*`).
- A further describe block begins after the visible portion. It checks that every operation the app actually calls resolves correctly, using `isImportedByApp`.

## Relationships
- Tests `@/infrastructure/http/response-schema-map` (`loadResponseSchemas`, `resolveRequestSchema`, `resolveResponseSchema`, `ResponseSchemaRoute`).
- Depends on the generated `@api/routes` (`ROUTES`) and `@api/schemas`, plus `collectModuleResponseSchemas` from `@/kernel/registry` and `enabledModules` from `@/modules`.
- Uses `asStub` from `tests/support/stub.ts`.
- The header `// requires-module: account, notes, locales` declares the modules this spec needs.
- The neighbours `src/modules/locales/tests/use-dictionary-aggregation.spec.ts`, `src/modules/shop-tasks/tests/notices.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are related through the dependency graph. The visible content shows no direct interaction with them.

## Notes
- Row order comes from the generator, which sorts by ascending param count. The spec only checks that `resolveResponseSchema` respects whatever order it is given.
- The tests read `openapi.yaml` and `src/` through `process.cwd()`, which is the project root under vitest. `import.meta.url` is not a file URL after the jsdom transform.
- The spec keeps no "not called by this client" exclusion list. Coverage is complete by construction, since module rows are claimed for every operation their `x-module` names.
