---
source: src/modules/products/tests/record-targets.spec.ts
generated_at: 2026-12-19T11:40:57.941849+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/record-targets.spec.ts

## Purpose
Vitest spec that checks the staff pages the `products` module declares for its records. It reads them the way the audit log and notification bell do: through the kernel registry, with only the products module installed. It confirms that audit entries and events about products resolve to the right page, and that deleted records resolve to nothing.

## Key elements
- **Audit targets suite**: uses `it.each` with `['product', 'ProductTarget']`. It calls `registerAuditTargets(collectModuleAuditTargets([appModule]))`, then expects `auditTargetRouteOf('product')` to be `'ProductTarget'`.
- **Event targets suite (`product.updated`)**: uses `it.each` with `['product.updated', 'ProductTarget']`. It calls `registerEventTargets(collectModuleEventTargets([appModule]))`, then expects `eventTargetRouteOf('product.updated')` to be `'ProductTarget'`.
- **`product.deleted` test**: after registering the event targets, expects `eventTargetRouteOf('product.deleted')` to satisfy `toBeUndefined()`. The test title gives the reason: the record is gone, so there is no page to open.

## Relationships
- Imports the default export of `src/modules/products/module.ts` (`appModule`). This is the only module passed to the collectors, and its audit and event target declarations are what the tests check.
- Also depends on the kernel's `collectModuleAuditTargets` and `collectModuleEventTargets` (to gather the declarations from the module) and on `registerAuditTargets`, `registerEventTargets`, `auditTargetRouteOf` and `eventTargetRouteOf` (to register them and look up routes). These come from `@/kernel/registry.ts` and `@/kernel/record-routes.ts`.

## Notes
- Each test registers targets itself and none resets them. Whether registration replaces or accumulates is defined in `record-routes.ts`, which this file doesn't show.
- To cover another audit type or event, add a row to the `it.each` tables. A "no page" event needs its own explicit test, as `product.deleted` has.
