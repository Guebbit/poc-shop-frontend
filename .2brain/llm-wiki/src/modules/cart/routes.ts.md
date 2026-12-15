---
source: src/modules/cart/routes.ts
generated_at: 2026-12-14T10:52:42.692557+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/routes.ts

## Purpose
Defines the cart module's route table: a single `Cart` route that the module registry merges into the app router. The page is open to guests and to every signed-in account, so no permission check applies.

## Key elements
- **Default export**: an array of `RouteRecordRaw` (checked with `satisfies RouteRecordRaw[]`) containing one route:
  - `path: 'cart'` (relative, so it is mounted under the module's registered path)
  - `name: 'Cart'`
  - `meta: { access: 'open', title: 'cart-page.page-title' }`. `access: 'open'` means no permission is required. `title` is an i18n-style key.
  - `component`: lazy-loaded via `() => import('./views/Cart.vue')`, which resolves to `src/modules/cart/views/Cart.vue`

## Relationships
- `src/modules/cart/module.ts`: the module registration is the natural consumer. The file's docs say the module registry merges these routes into the app router under the module's registered path.
- `src/modules/cart/tests/routes.spec.ts`: the spec for this route table.

## Notes
- The `open` access rationale: guests keep a cart in their browser until sign-in, and signed-in accounts have a server-side cart.
- The path is relative (`'cart'`, no leading slash), so the final URL depends on where the module is mounted.
