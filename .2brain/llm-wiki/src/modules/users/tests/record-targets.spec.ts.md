---
source: src/modules/users/tests/record-targets.spec.ts
source_sha256: f642d2da185e1ba23eb8017b058d4713e6ce88266508a7c8ce8d185bdcef79de
context_sha256: ac5f1271228eda85c586ff402771742b49f0038ad25c4290f28e42c82e41fa42
generated_at: 2026-12-19T11:53:20.233946+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/record-targets.spec.ts

## Purpose
A Vitest spec that checks which staff pages the `users` module declares for the records it owns. It reads them the way the audit log and notification bell do: through the registry, with only the users module installed.

## Key elements
- **Audit targets suite**: registers the module's audit targets, then asserts `auditTargetRouteOf('user')` returns `'UserTarget'`.
- **Event targets suite**: registers the module's event targets, then asserts `eventTargetRouteOf('user.updated')` returns `'UserTarget'`.
- **`user.erased` test**: asserts `eventTargetRouteOf('user.erased')` satisfies `toBeUndefined()`. The test title says this is because the record is gone.

## Relationships
- Imports the default export of `src/modules/users/module.ts` and passes it as the only module to `collectModuleAuditTargets([appModule])` and `collectModuleEventTargets([appModule])`. These collectors and the registration and lookup functions (`registerAuditTargets`, `registerEventTargets`, `auditTargetRouteOf`, `eventTargetRouteOf`) come from the kernel, not from the module.
- The module is the only graph neighbor. The spec tests what it declares for audit and event targets.

## Notes
- Each test re-registers the targets itself, so tests don't depend on each other's registration. The file never resets the registry.
- Route values are route names (`'UserTarget'`), not URLs.
- The audit and `user.updated` cases use `it.each` with a single row, so new record types or events can be added as extra rows.
