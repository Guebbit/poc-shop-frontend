---
source: src/modules/webhooks/tests/record-targets.spec.ts
generated_at: 2026-12-19T11:54:46.671117+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/record-targets.spec.ts

## Purpose
A Vitest spec that checks the `webhooks` module declares the staff page for each record type it owns. It reads the declaration the way the audit log and notification bell do, through the registry, with only this module installed.

## Key elements
- **`describe('the audit targets webhooks declares')`**: the only suite in the file.
- **`it.each([['webhook_subscription', 'WebhookTarget']])`**: a table of `[type, route]` pairs. Each row runs the test "names the page of a %s". Currently there is one row: `webhook_subscription` maps to `WebhookTarget`.
- **Test body**:
  1. Calls `collectModuleAuditTargets([appModule])`.
  2. Passes the result to `registerAuditTargets(...)`.
  3. Asserts that `auditTargetRouteOf(type)` equals the expected route.

## Relationships
- **`src/modules/webhooks/module.ts`**: its default export (`appModule`) is the webhooks module under test. It is the only module passed to the registry, so the test sees only the audit targets that module declares.

## Notes
- To cover another record type the module owns, add a `[type, route]` row to the `it.each` table.
- `collectModuleAuditTargets`, `registerAuditTargets` and `auditTargetRouteOf` come from the kernel (`@/kernel/registry.ts` and `@/kernel/record-routes.ts`).
- `registerAuditTargets` is called inside each test case, not in a setup hook. The file has no explicit reset or cleanup of the kernel's registered targets.
