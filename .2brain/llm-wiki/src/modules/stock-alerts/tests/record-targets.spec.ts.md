---
source: src/modules/stock-alerts/tests/record-targets.spec.ts
source_sha256: 762d943a691c30a7270ed1e0e9a302e74014a4629e5f1fa9dfde22dbbbd08f03
context_sha256: f474939c44a6600dad6112f30d4923a2824dbc87cc785bc9cc86af367358db7a
generated_at: 2026-12-14T12:57:34.577891+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/tests/record-targets.spec.ts

## Purpose
A Vitest spec that checks the event targets the `stock-alerts` module declares. It reads them through the kernel registry with only this module installed, the same way the audit log and the notification bell do. It confirms that a `stock_alert.sent` event resolves to the staff page of the record the event was about.

## Key elements
- **`describe('the event targets stock-alerts declares')`**: the single test suite.
- **`it.each([['stock_alert.sent', 'UserTarget']])`**: a parameterized case of `[eventName, route]`. Each row registers the module's targets and asserts the route for that event name. The only row maps `stock_alert.sent` to `UserTarget`.
- **`collectModuleEventTargets([appModule])`** (from `src/kernel/registry.ts`): gathers the event targets declared by the module.
- **`registerEventTargets(...)`** (from `src/kernel/record-routes.ts`): registers the collected targets.
- **`eventTargetRouteOf(eventName)`** (from `src/kernel/record-routes.ts`): looks up the route for an event name. The test asserts this value with `toBe`.

## Relationships
- Imports the default export of `src/modules/stock-alerts/module.ts` as `appModule`. It passes this as the only module to `collectModuleEventTargets`. The test therefore verifies the event-target declarations in that module file.

## Notes
- The test registers the targets inside each case and does not reset them. Registration is global kernel state.
- To cover another event, add a row to the `it.each` table.
