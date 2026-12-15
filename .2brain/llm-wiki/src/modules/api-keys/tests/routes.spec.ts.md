---
source: src/modules/api-keys/tests/routes.spec.ts
source_sha256: 2a9191185323eb7106a7e1c2404c3d313b013438d41f67e0b99116c19008851a
context_sha256: 05ae96fc1c7f192e1f716d955bce836c81625352afe2a6f9bf6ed70ad2207e46
generated_at: 2026-12-14T10:45:39.971509+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the `meta.access` and `meta.can` values declared by each api-keys route. It checks the module's raw route records directly, looked up by name, so it needs neither a resolved router, the locale prefix, nor the rest of the app. It exists because a route that silently loses `meta.access` looks the same as a public one. The expected values are therefore written out by hand instead of being derived. It lives with the module because it is a fact about this domain.

## Key elements
- `byName(name)`: helper that finds a `RouteRecordRaw` in the imported `routes` array by its `name`. It returns `undefined` if there is no match.
- `describe('api-keys route access')`: the test suite.
- Parametrised `it.each` test: for each `[name, access, action, subject]` row, asserts that the route exists, that `meta.access` equals `access`, and that `meta.can` equals `[action, subject]`. Expected rows:
  - `ApiKeysList`: access `auth`, can `['read', 'ApiKey']`
  - `ApiKeyCreate`: access `auth`, can `['create', 'ApiKey']`
- Completeness test: asserts that the sorted set of route names equals exactly `ApiKeysList` and `ApiKeyCreate`. A new route added without an access decision therefore fails the test.

## Relationships
- Imports the default export (the route record array) from `../routes` (`src/modules/api-keys/routes.ts`) and tests it directly. It has no other runtime dependencies beyond `vitest` and the `RouteRecordRaw` type from `vue-router`.

## Notes
- Adding, renaming, or removing an api-keys route requires updating both the `it.each` table and the name list in the completeness test.
- The completeness test sorts with `toSorted()`, so route order does not matter.
