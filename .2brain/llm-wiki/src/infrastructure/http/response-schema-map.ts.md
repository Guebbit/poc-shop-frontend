---
source: src/infrastructure/http/response-schema-map.ts
source_sha256: 4379017419d152f61b46856fcc5a27040575106d4ffe268ba4bffb13578f3074
context_sha256: 9a1898167b2e99a0bee523a2a0c157d0afdc7f35422bc61a369a51816afb7820
generated_at: 2026-12-19T11:03:18.520714+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/response-schema-map.ts

## Purpose
Route table that maps HTTP method and URL pattern to the Zod schema that validates the response. It can also map a route to a request-body schema. It lets `orvalMutator` call sites be checked against the contract without the mutator knowing which operation it serves. All rows reach the table through `loadResponseSchemas`, never through a static import of `@api/schemas`. This keeps the ~350 KB Zod contract in its own lazy chunk instead of every entry bundle.

## Key elements
- `ResponseSchemaRoute` — row shape: uppercase `method`, a `pattern` regex matched against the pathname, a response `schema`, and an optional `bodySchema`.
- `routesForModules(schemas, ownedBackendModules)` — returns the generated rows whose backend `x-module` is in the given list. It skips the names in `SESSION_AND_BOOT_SCHEMA_NAMES`. Each module's own response-schemas file calls it.
- `loadResponseSchemas(loaders)` — the only place `@api/schemas` is dynamically imported. It builds the core rows, runs every module loader, calls `registerResponseSchemas` with the combined rows, then sets `schemasReady`.
- `registerResponseSchemas(rows)` — replaces the whole table rather than appending. It is exported mainly for tests.
- `isResponseSchemaTableLoading()` — returns `true` until `loadResponseSchemas` has resolved.
- `resolveResponseSchema(method, url)` and `resolveRequestSchema(method, url)` — look up the response or request-body schema. Both return `undefined` when no row matches.
- Private helpers:
  - `buildCoreRouteSchemas` builds the core rows.
  - `resolveGeneratedSchema` turns a generated route's `schemaName` / `bodySchemaName` strings into real schemas.
  - `findRoute` does the matching.
- Private sets:
  - `UNCLAIMED_BACKEND_MODULES` is `antibot`, `audit-logs` and `sitemap`.
  - `SESSION_AND_BOOT_SCHEMA_NAMES` holds account/session and locale schemas that must be validated before any module is known to be enabled.

## Relationships
- `src/infrastructure/http/url.ts` — `findRoute` uses `toPathname` to get the pathname to test against each row's pattern.
- `src/infrastructure/http/validate.ts` — `validateResponseAgainstContract` there uses the table. It reads `isResponseSchemaTableLoading()` to skip its "no schema mapped" warning while the table is still empty.

## Notes
- `infrastructure` cannot import `@/modules`, so module rows arrive by registration. Anything that uses `orvalMutator` outside the app must also call `loadResponseSchemas`.
- The generated `@api/routes` (`ROUTES`) and `@api/schemas` supply the method, pattern and schema-name triples and the schemas themselves. `loadResponseSchemas` is called from the app's main entry after mount, behind `shouldValidateResponses()`.
- Until the load resolves, the table is empty and every lookup returns `undefined`. The lookups fail open, and a missing row is a maintenance gap, not an error.
- Every pattern is anchored with `^…$`. A `[^/]+` segment therefore cannot swallow a neighbouring literal segment, and registration order doesn't matter.
- A missing method defaults to `GET` and is uppercased.
- Core rows are the routes with no `module`, the routes in `UNCLAIMED_BACKEND_MODULES`, and the routes named in `SESSION_AND_BOOT_SCHEMA_NAMES`. Each module's own file excludes the last group.
- Method, pattern and schema name are generated from the OpenAPI contract, so they cannot drift from it. The runtime still resolves the schema object itself, because an axios config doesn't say which operation issued it.
