---
source: src/modules/products/tests/record-targets.spec.ts
generated_at: 2026-12-14T12:29:35.263100+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/record-targets.spec.ts

## Purpose
Vitest spec that checks the staff pages the `products` module declares for its records. It reads them the way the audit log and notification bell do: through the kernel registry, with only the products module installed. It confirms that audit entries and events about a product resolve to the right staff page.

## Key elements
- **Audit targets suite** (`it.each`): registers the module's audit targets with `registerAuditTargets(collectModuleAuditTargets([appModule]))`. It then expects `auditTargetRouteOf('product')` to return `'ProductTarget'`.
- **Event targets suite**: registers the module's event targets with `registerEventTargets(collectModuleEventTargets([appModule]))`.
  - `product.updated` resolves to `'ProductTarget'` through `eventTargetRouteOf`.
  - For `product.deleted`, the test asserts `toBeUndefined()`. The test is named "the record is gone", so there is no page to open.

## Relationships
- Imports the default export of `src/modules/products/module.ts` as `appModule`. It passes this as the only module to the collectors, so the tests exercise exactly what that module declares.
- It also imports the kernel helpers `collectModuleAuditTargets` and `collectModuleEventTargets` (from `@/kernel/registry.ts`), and `registerAuditTargets`, `auditTargetRouteOf`, `registerEventTargets` and `eventTargetRouteOf` (from `@/kernel/record-routes.ts`).

## Notes
- Each test re-registers the targets before asserting. Nothing here resets the registry between tests.
- The audit table has one row (`product` → `ProductTarget`) and the event table has one row (`product.updated` → `ProductTarget`). New declared targets can be added as rows.
- The routes are asserted as route-name strings, not paths.
