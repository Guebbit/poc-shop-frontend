---
source: src/modules/webhooks/tests/record-targets.spec.ts
source_sha256: 86e9e7f79fe77a48890533e09d2d2c7ded26760c236d452cc4b2e0a30b87e6eb
context_sha256: 57495c9ac55d40a30797ac7f12065bc13b8fd1bc5e2940a3af9eb72329717700
generated_at: 2026-12-14T13:16:25.896260+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/record-targets.spec.ts

## Purpose
A Vitest spec that checks the `webhooks` module declares the staff page for each record type it owns. It reads the declaration the way the audit log and the notification bell do: through the kernel registry, with only this module installed.

## Key elements
- **`describe('the audit targets webhooks declares')`**: the only suite in the file.
- **`it.each([['webhook_subscription', 'WebhookTarget']])`**: a table of `[type, route]` pairs. It currently holds one pair, mapping the `webhook_subscription` record type to the `WebhookTarget` route. Each pair gets its own test, "names the page of a %s".
- **Test body**:
  1. It calls `collectModuleAuditTargets([appModule])` to gather the audit targets from the module alone.
  2. It passes the result to `registerAuditTargets(...)`.
  3. It asserts that `auditTargetRouteOf(type)` returns the expected route name.

## Relationships
- Imports `appModule` (default export) from `src/modules/webhooks/module.ts`, the webhooks module definition under test. It is the only module passed to the collector.
- The collector and lookup functions (`collectModuleAuditTargets`, `registerAuditTargets`, `auditTargetRouteOf`) come from kernel files that are not part of this file's graph neighbors.

## Notes
- To cover another record type, add a `[type, route]` row to the `it.each` table.
- `registerAuditTargets` is called inside each test, so the tests rely on this registration. They don't assume anything was registered elsewhere. The file doesn't show whether registration resets between tests.
