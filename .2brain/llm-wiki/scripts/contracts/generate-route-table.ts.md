---
source: scripts/contracts/generate-route-table.ts
source_sha256: dcfe4762c2c371054c4321c7b65b28db294a8cc7fadb28547ef87980aa6af0e2
context_sha256: 3e329361d3f0c4b5be7e634db3ce9be5efc4b7f8ac1766f4d0dc9107669589aa
generated_at: 2026-12-14T09:30:52.654604+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-route-table.ts

## Purpose
A build-time script (run with `tsx`) that reads `openapi.yaml` and writes a TypeScript file containing a response-schema route table: one row per operation with an `operationId`. According to its header comments, the table is consumed by `src/infrastructure/http/response-schema-map.ts` and by each module's own `response-schemas.ts`. It deliberately does not import `@api/schemas`. Schema names stay plain strings, so the table can be used before the large zod chunk has loaded.

Usage: `tsx scripts/contracts/generate-route-table.ts --out <path>`

## Key elements
- **`ROOT` / `INPUT` / `OUTPUT`**: the repo root, `openapi.yaml` at that root, and the target path taken from `--out` via `requiredPath('out', ROOT)`.
- **`segmentToPatternSource` / `pathToPatternSource`**: convert an OpenAPI path template into a fully anchored (`^…$`) regex source. Each `{param}` becomes `[^/]+`, literal text is regex-escaped, and segments are joined with `\/`.
- **`schemaNameFor`**: builds `PascalCase(operationId) + 'Response'`, following orval's naming rule.
- **`bodySchemaNameFor`**: builds `PascalCase(operationId) + 'Body'`, but only when the operation declares a JSON request body. Otherwise it returns `undefined`.
- **`collectRedirectEnums`**: gathers each response's `x-redirect-query` enums into `redirectEnums`, keyed by operation id and then by query parameter.
- **Row building loop**: walks every path and every HTTP method, skips operations without an `operationId`, and builds a `Row` with these fields:
  - `method`
  - `patternSource`
  - `paramCount`
  - `schemaName`
  - `bodySchemaName`
  - `moduleName` (from `x-module`)
  - `noRefresh` (true only when `x-no-refresh` is `true`)
- **Sorting**: orders rows by `paramCount` ascending, then `patternSource`, then `method`.
- **Generated output**: the written file exports the `GeneratedRoute` interface, the `ROUTES` array, and `REDIRECT_QUERY_ENUMS` (declared `as const`). It begins with a "DO NOT EDIT" header that names `npm run gen:api` as the regeneration command.

## Relationships
- **`scripts/cli.ts`**: supplies `requiredPath`, which this script uses to resolve the `--out` argument. This is its only imported local dependency.

## Notes
- **Sort order matters.** Anchoring stops a `[^/]+` segment from matching a literal segment at a different depth. It does not stop that at the same depth: `/products/{id}` also matches `/products/facets`. Consumers use `find()`, so the first matching row wins. Sorting rows with fewer `{param}` segments first lets the more literal route win.
- **Deterministic output.** The alphabetical tie-breakers keep regenerated diffs stable.
- **Run-on-import.** The script does all its work at module top level. Importing it parses the YAML and writes the output file.
- **Duplicated naming logic.** `bodySchemaNameFor` repeats the capitalisation logic from `schemaNameFor` instead of calling it.
- **Regex literal output.** Patterns are written as `/…/` literals, which is why `/` is always escaped as `\/`.
- **`module` may be `undefined`.** This happens for the few system endpoints that no module owns.
