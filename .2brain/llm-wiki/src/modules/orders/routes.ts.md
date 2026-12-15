---
source: src/modules/orders/routes.ts
source_sha256: c074b59e92cb26bedb076f43a6c0be90879358002a48fb1b7917c8c76900f260
context_sha256: dfd0dff7833e99e46306135502d43619e161c439e9022c03bde5aec1dddd07ac
generated_at: 2026-12-14T11:55:22.634167+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/routes.ts

## Purpose
Route table for the orders module. Each record pairs a path with a lazy-loaded view and a `meta` block (`access`, optional `can`, `title`) that the router guard uses to enforce access. It is the module's default export, typed with `satisfies RouteRecordRaw[]`.

## Key elements
The default export is an array of six route records:

| Path | Name | View | Permission (`meta.can`) | Props |
|---|---|---|---|---|
| `orders` | `OrdersList` | `OrdersList.vue` | none (`access: 'auth'` only) | `{ scope: 'mine' }` |
| `sales/orders` | `SalesOrders` | `OrdersList.vue` | `['display', 'Order']` | `{ scope: 'all' }` |
| `sales/orders/new` | `OrderCreate` | `OrderCreate.vue` | `['create', 'Order']` | none |
| `sales/held-accounts` | `HeldAccounts` | `HeldAccounts.vue` | `['read', 'PurchaseHold']` | none |
| `orders/:id` | `OrderTarget` | `OrderTarget.vue` | none (`access: 'auth'` only) | `true` (route params) |
| `orders/:id/edit` | `OrderEdit` | `OrderEdit.vue` | `['update', 'Order']` | `true` (route params) |

- All routes use `access: 'auth'`.
- Every `title` is an i18n key.
- Views are loaded with dynamic `import()` from `./views/`.

## Relationships
- `src/modules/orders/module.ts`: the module definition that sits next to this file. It is the likely consumer of this table, but the import is not visible here.
- `src/modules/orders/tests/routes.spec.ts`: the spec for this route table.

## Notes
- `OrdersList.vue` backs two routes. `scope: 'mine'` is the account page and `scope: 'all'` is the staff page.
- The staff page uses `display:Order`, not `read:Order`. Every signed-in account holds `read:Order` for its own orders, so only the staff `display` action opens the staff page.
- `create:Order` is kept separate from reading, so raising an order is its own permission.
- `read:PurchaseHold` gives the support desk the held-accounts list and badge. According to the comment, the moderator can also place and lift holds.
- Routes use relative paths with no leading slash, so they are mounted under a parent set up elsewhere.
