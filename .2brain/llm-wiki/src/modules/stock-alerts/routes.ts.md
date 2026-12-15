---
source: src/modules/stock-alerts/routes.ts
source_sha256: 02de0ec99f43a53cdf0a1b0487112e1e64f96493221239e4fcf3e4a37d445d4e
context_sha256: f474939c44a6600dad6112f30d4923a2824dbc87cc785bc9cc86af367358db7a
generated_at: 2026-12-14T12:56:32.990858+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/routes.ts

## Purpose
Defines the route table for the stock alerts module. The module has one authenticated page in the account area. The module registry merges these routes into the app router, which mounts them under the module's registered path.

## Key elements
- **Default export**: a `RouteRecordRaw[]` (checked with `satisfies`) that holds a single route:
  - `path`: `'stock-alerts'`. It is relative, with no leading slash.
  - `name`: `'StockAlerts'`.
  - `meta.access`: `'auth'`, so the page requires an authenticated user.
  - `meta.title`: `'stock-alerts-page.page-title'`, which looks like an i18n key.
  - `component`: a lazy-loaded view, imported dynamically from `src/modules/stock-alerts/views/StockAlerts.vue`.

## Relationships
- `src/modules/stock-alerts/module.ts` is the module's registration entry. The file's doc comment says the module registry merges this route table into the app router, and `module.ts` is the module-side counterpart to that. The file itself imports nothing from `module.ts`. Its only import is the `RouteRecordRaw` type from `vue-router`.

## Notes
- The `satisfies` operator type-checks the array against `RouteRecordRaw[]` and keeps the literal types of the entries.
- The `meta.access` and `meta.title` values are consumed elsewhere, such as in route guards and title handling. This file only declares them.
