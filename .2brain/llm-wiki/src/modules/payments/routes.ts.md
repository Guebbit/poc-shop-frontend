---
source: src/modules/payments/routes.ts
generated_at: 2026-12-19T11:36:11.392965+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/routes.ts

## Purpose
Route table for the payments domain. It defines a single staff-facing page, the payments list. Paying is a panel on the order, not a route, so no other payment routes exist.

## Key elements
- **Default export**: an array of `RouteRecordRaw` (checked with `satisfies RouteRecordRaw[]`) containing one route:
  - `path: 'sales/payments'`, `name: 'PaymentsList'`
  - `component`: lazy-loaded via `import('./views/PaymentsList.vue')` (the `views/PaymentsList.vue` file in this module's directory)
  - `meta.access: 'auth'`: the user must be authenticated.
  - `meta.can: ['display', 'Payment']`: the route is gated by the `display` action on the `Payment` subject.
  - `meta.title: 'payments-list-page.page-title'`: an i18n key for the page title.

## Relationships
- `src/modules/payments/module.ts` is in the same module directory. The default export is a plain route array, so it presumably gets registered from there, but this file doesn't show that.
- `src/modules/payments/tests/routes.spec.ts` is the spec for this route table.

## Notes
- The permission is `display`, not `read`, on purpose. `read:Payment` answers `can` for a customer, so only `display:Payment` restricts the page to staff.
- The `path` has no leading slash (`'sales/payments'`), so it is relative. The parent route that mounts it is not defined here.
