---
source: src/modules/products/routes.ts
source_sha256: c380284148505b44c9add4a4cda03d93bdca2a29921518b5bd84d180177b35fb
context_sha256: b52672857d33563155dc04eac8d7f509ca1c820895afeff6dd07ada74efb5fd5
generated_at: 2026-12-14T12:21:23.553271+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/routes.ts

## Purpose
Defines the route table for the products domain. The default export is an array of vue-router `RouteRecordRaw` entries. The module manifest consumes it, and it is merged into the app router. Listing and viewing products are public. Creating and editing require authentication and permission.

## Key elements
- **Default export**: an array typed with `satisfies RouteRecordRaw[]`. All components are lazy-loaded with dynamic `import()` from `./views/`.
- **`ProductsList`** (`products`): public list page, title key `products-list-page.page-title`.
- **`ProductCreate`** (`products/create`): requires `access: 'auth'` and `can: ['create', 'Product']`. Loads `ProductCreate.vue`.
- **`ProductTarget`** (`products/:id`): public detail page. `props: true` passes the `id` param to the component as a prop.
- **`ProductEdit`** (`products/:id/edit`): requires `access: 'auth'` and `can: ['update', 'Product']`. It also uses `props: true`.

## Relationships
- `src/modules/products/module.ts`: the module manifest that consumes this route table, as the file's header states.
- `src/modules/products/tests/routes.spec.ts`: the spec file for these routes.

## Notes
- Each route's `meta.title` is an i18n-style key (for example `product-target-page.page-title`), not literal text.
- Access control is declared in route `meta`: `access` and `can` (an action and subject pair). This file only declares them. Enforcement happens elsewhere.
- `products/create` is declared before `products/:id` for readability. vue-router ranks static segments above dynamic ones regardless of order, so `create` would not be matched as an `id` either way.
- Paths have no leading slash, so they are relative to wherever the router merges them.
