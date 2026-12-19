---
source: src/modules/cart/routes.ts
generated_at: 2026-12-19T11:21:23.523948+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/routes.ts

## Purpose
Defines the cart module's route table. It has a single route, a lazy-loaded cart page, that is open to guests and to every signed-in account. The module registry merges it into the app router under the module's registered path.

## Key elements
- **Default export**: an array of `RouteRecordRaw` (checked with `satisfies RouteRecordRaw[]`) containing one route:
  - `path: 'cart'`, a relative path, so the final URL depends on where the module is mounted.
  - `name: 'Cart'`.
  - `meta.access: 'open'`, so no permission is required.
  - `meta.title: 'cart-page.page-title'`, which looks like an i18n key.
  - `component`: a dynamic import of `src/modules/cart/views/Cart.vue` (written as `./views/Cart.vue` in the file), so the view is loaded lazily.

## Relationships
- `src/modules/cart/module.ts`: the module definition. The file's doc comment says the module registry merges these routes into the app router. How `module.ts` references this file isn't visible here.
- `src/modules/cart/tests/routes.spec.ts`: the spec for this route table.

## Notes
- The access is `'open'` because guests have a cart too, kept in their browser until sign-in. Signed-in accounts have a server-side cart. No permission check is needed for either.
- `satisfies` keeps the literal types of the entries while still type-checking them against `RouteRecordRaw`.
