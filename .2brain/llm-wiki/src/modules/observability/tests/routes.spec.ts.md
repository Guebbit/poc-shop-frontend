---
source: src/modules/observability/tests/routes.spec.ts
source_sha256: ce5258981a1222216ad090c6972760f6654ef9696a0863278bc7baef43d06ad8
context_sha256: 703e6df063c6b2dcaf158c88d62dc0b146ae40dfea95c7b9d18ea285fcd01ad9
generated_at: 2026-12-14T11:48:11.606209+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/routes.spec.ts

## Purpose
A Vitest spec that checks every route declared by the observability module has the expected access requirement in `meta.access` and `meta.can`. A route that loses its access metadata would still render and pass other tests but be open to anyone. The expected values are therefore written out literally rather than derived from the records under test.

## Key elements
- `byName(name)`: helper that finds a `RouteRecordRaw` in the imported `routes` array by its `name`.
- `it.each` table: asserts each route exists, has `meta.access` equal to `'auth'`, and has `meta.can` equal to `[action, subject]`:
  - `Admin`: `read`, `ObservabilitySnapshot`
  - `AuditLog`: `read`, `AuditLog`
  - `RealtimePlayground`: `read`, `ObservabilitySnapshot`
- "declares no route this file does not know about": compares the sorted route names with `['Admin', 'AuditLog', 'RealtimePlayground']`. This fails when a route is added without a decision about its access.

## Relationships
- Imports the default `routes` export from `../routes` (`src/modules/observability/routes.ts`) and asserts directly on those raw route records.
- It doesn't resolve a router, so it needs neither the locale prefix nor the rest of the app.

## Notes
- The header says this spec checks that the access declarations are *present*. A separate router spec proves enforcement is *attached*.
- The spec lives with the module rather than in a platform-wide spec. This way, deleting the domain doesn't break a shared table (see `docs/understand/modules.md`).
- Adding a route to the module requires updating both the `it.each` table and the name list in the last test.
