---
source: src/modules/wishlist/routes.ts
generated_at: 2026-12-19T11:55:16.625164+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/routes.ts

## Purpose
Defines the route table for the wishlist module. It declares a single authenticated route that the module registry merges into the app router, mounted under the module's registered path.

## Key elements
- **Default export**: an array of `RouteRecordRaw` entries, checked with `satisfies RouteRecordRaw[]`. It holds one route:
  - `path: 'wishlist'` (relative, no leading slash)
  - `name: 'Wishlist'`
  - `meta: { access: 'auth', title: 'wishlist-page.page-title' }`. `access: 'auth'` marks it as requiring authentication. `title` is an i18n-style key.
  - `component`: lazy-loaded with `() => import('./views/Wishlist.vue')`. This resolves to `src/modules/wishlist/views/Wishlist.vue`.

## Relationships
- `src/modules/wishlist/module.ts` is the module's entry point. The file's doc comment says the module registry merges these routes into the app router, so `module.ts` is presumably what registers them. This file only exports the array.
- `src/modules/wishlist/tests/routes.spec.ts` is the spec for this route table.

## Notes
- The path is relative, so the full URL depends on the path the module is registered under.
- The `access` and `title` meta values are read by code outside this file. The file only declares them.
- The view is imported dynamically, so it lands in a separate chunk.
