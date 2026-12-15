---
source: src/modules/users/tests/routes.spec.ts
source_sha256: 8146117b9856a0c5dee7ec9635b3b508c0b6e1845714d08e3b2424074fca65d8
context_sha256: 1aa824bd65dc04abe3cf51aee015a5faebe2080e0d1a44f465e8f30be74459bc
generated_at: 2026-12-14T13:08:14.486359+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the `meta.access` and `meta.can` values declared by each users route. It reads the module's own route records directly, not a resolved router, so it needs neither the locale prefix nor the rest of the app. A route that silently loses `meta.access` looks the same as a public one. For that reason the expected values are written out literally instead of being derived. The router spec checks that enforcement is attached. This spec checks that the declarations exist.

## Key elements
- `byName(name)`: a helper that finds a `RouteRecordRaw` in the imported `routes` array by its `name`. It returns `undefined` if there is no match.
- `describe('users route access')` with an `it.each` table. Each row is `[name, access, action, subject]`:
  - `UsersList`: `auth`, `read User`
  - `UserCreate`: `auth`, `create User`
  - `UserTarget`: `auth`, `read User`
  - `UserEdit`: `auth`, `update User`

  Each case asserts that the route exists, that `meta.access` equals the expected access, and that `meta.can` equals `[action, subject]`.
- Completeness test: asserts that the sorted list of all route names equals the sorted list of the four known names. A new route added without an access decision fails the test.

## Relationships
- Imports the default export of `src/modules/users/routes.ts` (`../routes`), the only code under test. It also uses vue-router's `RouteRecordRaw` type and Vitest's `describe`, `expect` and `it`.

## Notes
- Adding or renaming a users route means updating both the `it.each` table and the name list in the completeness test.
- The `action ? [action, subject] : undefined` branch lets a row with a falsy action expect no `meta.can`. No current row uses it.
- The check is by route name, so it does not cover route paths or nested children. It only looks at top-level records in `routes`.
