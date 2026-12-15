---
source: src/modules/returns/routes.ts
generated_at: 2026-12-14T12:36:29.920257+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/routes.ts

## Purpose
Route table for the returns module. It defines three lazily loaded pages: the returns list, a staff queue over that same list, and the page for a single return. The default export is an array of `RouteRecordRaw` records, checked with `satisfies`. The app's module registry mounts it.

## Key elements
- **Default export**: a `RouteRecordRaw[]` with three routes:
  - `returns` (`ReturnsList`): the returns list, loading `./views/ReturnsList.vue`. The module doc says the server decides what it shows: a customer's own returns, or every return for staff. Requires `access: 'auth'` only. Title key: `returns-list-page.page-title`.
  - `sales/returns` (`SalesReturns`): the staff queue. It loads the same `./views/ReturnsList.vue` as `ReturnsList`. It adds `can: ['read', 'Return']`, which the code comment says only staff hold. Title key: `returns-list-page.page-title-sales`. It is a separate route so the admin menu can have its own entry and badge.
  - `returns/:id` (`ReturnTarget`): a single return, loading `./views/ReturnTarget.vue`. `props: true` passes `:id` to the component as a prop. Title key: `return-target-page.page-title`.

## Relationships
- `src/modules/returns/module.ts` is the returns module's entry point. It presumably supplies these routes to the module registry, but that wiring isn't visible in this file.
- `src/modules/returns/tests/routes.spec.ts` is the spec for this route table.

## Notes
- The queue is the only route that needs a permission beyond a session. Per the module doc, what a caller may do to a return is governed by `Return.actions`, not by these routes.
- `ReturnsList` and `SalesReturns` share one component. Route name and `meta` distinguish them, so the title differs between the two.
