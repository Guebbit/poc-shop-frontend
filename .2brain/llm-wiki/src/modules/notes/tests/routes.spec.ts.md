---
source: src/modules/notes/tests/routes.spec.ts
source_sha256: 1a1813a340e26f946dcf97d41102389a208899e8dbc24b35f94665c063fd04ee
context_sha256: 07b2ac9afa9ebdbd1b57dacf36fa6063ef14e6ee48f94d4dd215be543b5d786b
generated_at: 2026-12-14T11:37:27.680642+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the access rules of every route declared by the notes module. It checks the module's raw route records by name instead of a resolved router. Each expected value is written out, not derived, so a route that quietly loses `meta.access` can't pass as a public one.

## Key elements
- `byName(name)`: helper that finds a `RouteRecordRaw` in the imported `routes` array by its `name`. It returns `undefined` if none matches.
- `note route access` (the `describe` block), with these tests:
  - Parameterized test (`it.each`) for `NotesList` (`read`), `NoteCreate` (`create`), `NoteTarget` (`read`) and `NoteEdit` (`update`). Each must have `meta.access === 'auth'` and `meta.can` equal to `[action, 'Note']`.
  - `NotePublished` must exist and have no `access` or `can` key in `meta`. This is the one public route, since reading a published note needs no account.
  - No route may declare `beforeEnter`, so each view loads its own record instead of fetching in a guard.
  - Ordering: the `notes/create` path must come before `notes/:id`, so "create" is never read as an id.
  - Completeness: the set of route names must equal exactly `NotesList`, `NoteCreate`, `NotePublished`, `NoteTarget` and `NoteEdit`. Adding or removing a route fails this test.

## Relationships
- Imports the default export (the route record array) from `src/modules/notes/routes.ts` and asserts on it directly. It does not build a router.

## Notes
- The public-route and `beforeEnter` checks use `not.toHaveProperty` and `'beforeEnter' in route`. The route table `satisfies RouteRecordRaw[]`, so undeclared keys can't be read as properties, and the tests treat absence as the assertion.
- The name-set test sorts both sides with `toSorted()`, so the declared order doesn't matter there. Path order is checked separately.
- Adding a route to `routes.ts` requires updating this spec, both the name list and the access expectations.
