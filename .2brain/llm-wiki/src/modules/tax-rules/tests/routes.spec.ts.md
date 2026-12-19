---
source: src/modules/tax-rules/tests/routes.spec.ts
source_sha256: 4dc255880a2d089810f969314a0cf0997ab8aaf82ea6cd16f23d9800edf4710d
context_sha256: 870aa01beee04df10c3443d90b6acc5ce920c9527e546127600cb40e9890f614
generated_at: 2026-12-19T11:51:51.976747+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the access metadata (`meta.access` and `meta.can`) declared by each route in the tax-rules module. The expected values are written out literally rather than derived. A route that quietly loses `meta.can` would look the same as a public route, so the test makes that regression visible.

## Key elements
- `byName(name)`: a helper that returns the route record from the module's routes whose `name` matches, or `undefined`.
- `describe('tax-rules route access')`: the suite, with two tests.
- Parameterised test (`it.each`): covers two routes.
  - `TaxRates` at path `tax-rules`.
  - `TaxCountryRules` at path `tax-rules/country`.
  - For each route it asserts the `path`, `meta.access === 'auth'`, and `meta.can` equal to `['read', 'TaxRule']`.
- Completeness test: asserts that the sorted list of route names is exactly `['TaxCountryRules', 'TaxRates']`. Adding or removing a route therefore fails the test until the spec is updated.

## Relationships
- Imports the default export of `src/modules/tax-rules/routes.ts` (the module's route records) and checks those records by name. It does not mock them.
- Uses `RouteRecordRaw` from `vue-router` for typing only.

## Notes
- If a route is missing, `byName(...)?.path` is `undefined`, so the assertions fail rather than throw.
- The completeness test only checks names. It does not check nested or child routes.
- The test uses `toSorted()`, which needs a runtime that supports it (Node 20 or later).
