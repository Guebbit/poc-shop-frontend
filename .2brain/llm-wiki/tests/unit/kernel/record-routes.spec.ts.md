---
source: tests/unit/kernel/record-routes.spec.ts
generated_at: 2026-12-19T12:25:24.250524+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/record-routes.spec.ts

## Purpose
Vitest unit tests for the audit-target and event-target registries in `src/kernel/record-routes.ts`. They check that each registry answers only for types or families that were registered, and that installing a new list replaces the previous one instead of adding to it.

## Key elements
- **`describe('the audit-target registry')`**
  - Registers `{ order: 'OrderTarget' }`. It expects `auditTargetRouteOf('order')` to return `'OrderTarget'`.
  - It expects `toBeUndefined()` for the unregistered `'api_key'` and for the prototype name `'toString'`.
  - Registering `{}` after `{ order: ... }` makes `'order'` resolve to nothing (`toBeUndefined()`).
- **`describe('the event-target registry')`**
  - **Family lookup:** `eventTargetRouteOf('user.registered')` resolves to `'UserTarget'` through the `user` family entry.
  - **Exact name overrides family:** with `{ user: 'UserTarget', 'user.erased': false }`, `'user.erased'` resolves to nothing (`toBeUndefined()`). An exact event name wins over its family, and `false` disables routing for that event.
  - **Undeclared families:** `'unknown.thing'` and the prototype-like `'constructor.x'` both resolve to nothing.
  - **Replacement:** registering `{}` clears earlier registrations.
- **Imported API:** `registerAuditTargets`, `registerEventTargets`, `auditTargetRouteOf`, `eventTargetRouteOf`.

## Relationships
No graph neighbors are listed for this file. It imports the four functions under test from the module `record-routes.ts` in the kernel, via the `@/kernel/record-routes.ts` alias.

## Notes
- The tests never reset the registries explicitly. Each test calls the register function first, and every register call replaces the whole list. This is why the tests don't depend on each other.
- The prototype-name checks (`toString`, `constructor.x`) guard against lookups that fall through to `Object.prototype` properties.
