---
source: src/modules/stats/tests/routes.spec.ts
source_sha256: fe3a36895c9fd244c81bd96a0890cb7f9a11675c681e8326b510c423876aa882
context_sha256: 6d7edfaaf889cab6a4bef8841f648dd99c56b34ddb272d29d8775709c06977d6
generated_at: 2026-12-14T12:54:08.399299+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the `meta.access` and `meta.can` values declared by every route in the stats module. A route that silently loses its permission would look the same as a public one. The expected values are therefore written out literally instead of being derived from the routes.

## Key elements
- `byName(name)`: helper that finds a route record in the imported `routes` array by its `name`. It returns `undefined` if none matches.
- `stats route access` (`it.each`): runs for `StatsDashboard` and `StatsProductSales`. For each, it asserts that the route exists, that `meta.access` is `'auth'`, and that `meta.can` equals `['read', 'Stats']`.
- "declares no route this file does not know about": compares the sorted route names with the sorted list `['StatsDashboard', 'StatsProductSales']`. Adding or removing a route fails the test until the spec is updated.
- "hands the product id to the view as a prop": asserts that `StatsProductSales` has `props: true`.

## Relationships
- Imports the default `routes` export from `src/modules/stats/routes.ts` (`../routes`). That array of `RouteRecordRaw` is the only thing under test.

## Notes
- The route-list test works as a guard. A new stats route needs an access and permission entry here, or that test fails.
- `toSorted()` is used for order-independent comparison.
