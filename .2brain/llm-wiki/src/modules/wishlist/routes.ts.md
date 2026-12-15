---
source: src/modules/wishlist/routes.ts
generated_at: 2026-12-14T13:21:42.219181+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/routes.ts

## Purpose
Defines the route table for the wishlist module. It contains a single authenticated route, and the module registry merges it into the app router under the module's registered path.

## Key elements
- **Default export**: a `RouteRecordRaw[]` array, typed with `satisfies` so the literal shape is kept while still being checked against vue-router's type.
- **Wishlist route**:
  - `path: 'wishlist'` (relative, with no leading slash)
  - `name: 'Wishlist'`
  - `meta: { access: 'auth', title: 'wishlist-page.page-title' }`
  - `component`: lazy-loaded with `() => import('./views/Wishlist.vue')`, which resolves to `src/modules/wishlist/views/Wishlist.vue`

## Relationships
- `src/modules/wishlist/module.ts` is the module's entry point. The file's doc comment says the module registry merges these routes into the app router, so this array is presumably what `module.ts` registers.
- `src/modules/wishlist/tests/routes.spec.ts` is the spec for this route table.

## Notes
- `meta.access: 'auth'` marks the route as requiring an authenticated user. The guard that enforces it is not in this file.
- `meta.title` is a translation key (`wishlist-page.page-title`), not literal text.
- The path is relative because the app router mounts it under the module's registered path.
