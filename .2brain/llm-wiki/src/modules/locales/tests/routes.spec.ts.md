---
source: src/modules/locales/tests/routes.spec.ts
source_sha256: 6e3c161d4dbce042ba30429a2518ac5add92d8ce3be30d3391a9a889fdac3fd3
context_sha256: 07cf95c197b1cc439f1a8de16e5cb8e3922f04bad35d752762ad1473d441fdcb
generated_at: 2026-12-14T11:29:13.404337+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the `meta.access` and `meta.can` declarations on every route in the locales module. It reads the module's raw route records and looks routes up by name, so it needs neither a resolved router nor the locale prefix. A route that silently loses `meta.access` would look the same as a public one. For that reason the expected values are written out literally instead of derived. It checks that the declarations exist. A separate router spec proves that enforcement is attached.

## Key elements
- `byName(name)`: a helper that finds a `RouteRecordRaw` in the imported `routes` by its `name`, or returns `undefined`.
- `describe('locales route access')` with a table-driven `it.each` over these routes. For each, it asserts the route exists, `meta.access` equals the expected value, and `meta.can` equals `[action, subject]`:
  - `LocalesList`: `auth`, `update`, `Locale`
  - `LocalesDictionary`: `auth`, `update`, `Locale`
  - `LocaleEntries`: `auth`, `update`, `Locale`
  - `EntityTranslations`: `auth`, `read`, `Translation`
- Exhaustiveness test, "declares no route this file does not know about": the sorted list of route names must equal exactly the four names above.

## Relationships
- Imports the default `routes` array from `src/modules/locales/routes.ts` and tests it directly. Any change to the route names or access declarations there must be mirrored in this spec.
- Uses `RouteRecordRaw` from `vue-router` as a type only.

## Notes
- `EntityTranslations` deliberately uses a different permission key (`translations.read`, subject `Translation`) from the other three routes (`locales.update`, subject `Locale`). A translations-only role could reach the generic translations route without holding `locales.update`. The spec's comment says no shipped role has that shape.
- The exhaustiveness test forces an explicit access decision whenever a route is added. Its comment singles out the delete-everything dictionary import as otherwise unguarded by any spec.
- The spec lives with the module because the declarations are a fact about this domain. It cites `docs/understand/modules.md`.
