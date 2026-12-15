---
source: src/infrastructure/http/response-schema-map.ts
source_sha256: 4379017419d152f61b46856fcc5a27040575106d4ffe268ba4bffb13578f3074
context_sha256: 5c3e8177a38c57775036fc5965d148e57afe1cbeead4f6d9d2a53f539d57a2ae
generated_at: 2026-12-14T09:59:28.716028+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/response-schema-map.ts

## Purpose
A route table that maps an HTTP method and URL pattern to the Zod schema validating that endpoint's response (and optionally its request body). It lets `orvalMutator` validate live responses without knowing which operation it serves. The `@api/schemas` contract (about 350 KB with zod) is only reached through a dynamic `import()` inside `loadResponseSchemas`, so it lands in its own lazy chunk instead of every entry bundle.

## Key elements
- `ResponseSchemaRoute` (interface): a row with `method` (uppercase), `pattern` (`RegExp` matched against the pathname), `schema` (response `zod.ZodType`), and optional `bodySchema` (request body).
- `routesForModules(schemas, ownedBackendModules)`: returns the generated `ROUTES` rows whose `x-module` is in the owned list, resolved against the loaded schemas namespace. Each module's own response-schemas file calls it. It skips names in `SESSION_AND_BOOT_SCHEMA_NAMES`.
- `loadResponseSchemas(moduleResponseSchemaLoaders)`: dynamically imports `@api/schemas`, builds the core rows, runs every module loader, and calls `registerResponseSchemas` with the combined rows. It then sets `schemasReady`.
- `registerResponseSchemas(rows)`: replaces (does not append to) the current table. Mainly exported for tests.
- `isResponseSchemaTableLoading()`: returns `true` until `loadResponseSchemas` has completed.
- `resolveResponseSchema(method, url)`: returns the response schema for a request, or `undefined`.
- `resolveRequestSchema(method, url)`: returns the JSON body schema for a request, or `undefined`. It uses the same lookup as `resolveResponseSchema`.
- Internal helpers:
  - `resolveGeneratedSchema` turns a generated `ROUTES` row into a `ResponseSchemaRoute` by looking up `schemaName` and `bodySchemaName` as string keys on the schemas namespace.
  - `buildCoreRouteSchemas` selects the "core" rows.
  - `findRoute` matches a method and pathname against the table.
- Constants:
  - `UNCLAIMED_BACKEND_MODULES` holds `antibot`, `audit-logs` and `sitemap`.
  - `SESSION_AND_BOOT_SCHEMA_NAMES` lists the account/session and locale schemas that stay on the core shelf.

## Relationships
- `src/infrastructure/http/url.ts`: `findRoute` uses `toPathname` from it to normalise the request URL before matching.
- `src/infrastructure/http/validate.ts`: per this file's docs, `validateResponseAgainstContract` reads `isResponseSchemaTableLoading()` so it can skip its "no schema mapped" warning until the table is installed.
- `tests/support/unit/orval-fixture-schema.ts`: a neighbor in the dependency graph. The file's header says anything exercising `orvalMutator` outside the app must also register rows.
- `docs/reference/src-modules.md`: a documentation neighbor.

## Notes
- Rows come from the generated `@api/routes` `ROUTES` table, which supplies method, pattern, schema name, body schema name and module. Method, pattern and schema name are never hand-typed. The schema lookup is a runtime string-keyed cast on the namespace.
- This file cannot import `@/modules`, so module rows arrive by registration: the app entry calls `loadResponseSchemas(collectModuleResponseSchemas(enabledModules))` after mount, gated by `shouldValidateResponses()`.
- Core rows are `GET /` and the rows with no `x-module`, the `UNCLAIMED_BACKEND_MODULES` rows, and the `SESSION_AND_BOOT_SCHEMA_NAMES` rows. Module rows are everything else a module claims. `orders` also claims backend `invoicing`, and `account` also claims backend `addresses`.
- The table is empty until `loadResponseSchemas` resolves. During that window `resolveResponseSchema` fails open and returns `undefined`, so early requests (for example the `/locales` GET before mount) are unvalidated.
- A missing row is not an error. The caller warns in dev, because an unmapped route is a maintenance gap and not proof the response is wrong.
- Patterns are anchored with `^…$`, so `^/orders/[^/]+$` cannot match `/orders/abc/invoice`. Registration order therefore does not matter.
