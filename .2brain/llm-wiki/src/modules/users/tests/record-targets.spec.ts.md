---
source: src/modules/users/tests/record-targets.spec.ts
source_sha256: f642d2da185e1ba23eb8017b058d4713e6ce88266508a7c8ce8d185bdcef79de
context_sha256: ac5f1271228eda85c586ff402771742b49f0038ad25c4290f28e42c82e41fa42
generated_at: 2026-12-14T13:08:08.008664+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/record-targets.spec.ts

## Purpose
Vitest spec that checks which staff pages the `users` module declares for the records it owns. It reads them the way the audit log and the notification bell do: through the kernel registry, with only the `users` module installed.

## Key elements
- **Audit targets suite**: registers the module's audit targets and asserts that record type `user` resolves to the route `UserTarget`. It uses `it.each`, so more type/route pairs can be added as rows.
- **Event targets suite**: registers the module's event targets and asserts that the event `user.updated` resolves to the route `UserTarget`. This is also `it.each`-driven.
- **`user.erased` case**: asserts with `toBeUndefined()` that `eventTargetRouteOf('user.erased')` returns nothing, because the record no longer exists and there is no page to open.

## Relationships
- Imports the default export of `src/modules/users/module.ts` as `appModule`. This is the only module passed to the collectors, so the assertions cover only what `users` declares.
- Also uses helpers from the kernel (`collectModuleAuditTargets` and `collectModuleEventTargets` from the registry, and `registerAuditTargets`, `registerEventTargets`, `auditTargetRouteOf` and `eventTargetRouteOf` from the record-routes file). These are not graph neighbors. The collectors take `[appModule]`, their results go to the register functions, and the route-lookup functions read the routes back.

## Notes
- Each test re-registers the targets before asserting. The registrations are module-level state in the kernel's record-routes file, so the tests do not depend on run order.
- Route names are compared as plain strings (`'UserTarget'`). Renaming the route in the module's declarations breaks these tests.
