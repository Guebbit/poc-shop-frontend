---
source: src/modules/payments/routes.ts
generated_at: 2026-12-14T12:12:17.925861+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/routes.ts

## Purpose
Route table for the payments domain. It defines a single staff-facing page, the payments list. Paying is a panel on the order, not a route, so no payment-entry route exists here.

## Key elements
- **Default export**: an array of `RouteRecordRaw` (checked with `satisfies RouteRecordRaw[]`) containing one route:
  - `path: 'sales/payments'`, a relative path with no leading slash.
  - `name: 'PaymentsList'`.
  - `component`: lazy-loaded with `() => import('./views/PaymentsList.vue')`, the payments list view.
  - `meta.access: 'auth'`, so the user must be authenticated.
  - `meta.can: ['display', 'Payment']`, the permission needed to open the page.
  - `meta.title: 'payments-list-page.page-title'`, an i18n key for the page title.

## Relationships
- `src/modules/payments/module.ts` sits in the same module directory and is the module's other entry file. This file doesn't import it, so how the two are wired together isn't visible here.
- `src/modules/payments/tests/routes.spec.ts` is the spec that covers this route table.
- The only import is `RouteRecordRaw` from `vue-router`, used as a type.

## Notes
- The permission is `display`, not `read`, on purpose. `read:Payment` answers `can` for a customer, while only `display:Payment` opens the page, so the page stays staff-only.
- The relative `path` suggests the routes are mounted under a parent route. The parent isn't defined in this file.
