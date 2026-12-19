---
source: tests/unit/kernel/record-routes.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:54:02.956176+00:00
=======
generated_at: 2026-12-19T06:42:34.219358+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/record-routes.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for the audit-target and event-target registries in `src/kernel/record-routes.ts`. They pin down two guarantees: a registry answers only for types or families that were registered, and installing a new list replaces the previous one instead of merging into it.

## Key elements
- **`audit-target registry` suite**
  - Registers `{ order: 'OrderTarget' }`. `auditTargetRouteOf('order')` returns `'OrderTarget'`. Unregistered types such as `'api_key'`, and prototype names such as `'toString'`, are expected to be undefined (`toBeUndefined`).
  - Registering `{}` after a populated list clears the earlier entries.
- **`event-target registry` suite**
  - Routes are looked up by family, so `'user.registered'` resolves through the `user` entry to `'UserTarget'`.
  - An exact event name takes precedence over its family. With `'user.erased': false`, `eventTargetRouteOf('user.erased')` is expected to be undefined (`toBeUndefined`).
  - Undeclared families are expected to be undefined, including prototype names like `'constructor.x'`.
  - Re-installing `{}` clears the earlier entries.
- **Functions under test:** `registerAuditTargets`, `registerEventTargets`, `auditTargetRouteOf`, `eventTargetRouteOf`.

## Relationships
The file has no graph neighbors. It imports the four functions above from the module `@/kernel/record-routes.ts` (a path alias).

## Notes
- The tests call the register functions directly and do not reset state between tests. Each test installs its own list first, so isolation relies on the replace-on-install behavior.
- The prototype-name cases (`toString`, `constructor`) guard against lookups that would otherwise fall through to `Object.prototype`.
- In the event registry, `false` appears to act as an explicit opt-out for a single event within an otherwise routed family. The tests only show this for `'user.erased'`.
=======
Vitest unit tests for the audit-target and event-target registries in `src/kernel/record-routes.ts`. They check that each registry answers only for types or families that were registered, and that installing a new list replaces the previous one instead of adding to it.

## Key elements
- **`describe('the audit-target registry')`**
  - Registers `{ order: 'OrderTarget' }`. It expects `auditTargetRouteOf('order')` to return `'OrderTarget'`.
  - It uses `toBeUndefined` for an unregistered type (`'api_key'`) and for a prototype name (`'toString'`).
  - A second test registers `{}` after an earlier registration and expects `'order'` to resolve to nothing (`toBeUndefined`).
- **`describe('the event-target registry')`**
  - Registers `{ user: 'UserTarget', 'user.erased': false }`. It expects `user.registered` to resolve to `'UserTarget'` through its family.
  - It expects `user.erased` to be `toBeUndefined`, so an exact event name wins over its family and `false` opts that event out.
  - An undeclared family (`unknown.thing`) and a prototype-named family (`constructor.x`) both resolve to nothing.
  - Re-registering with `{}` clears the earlier `user` family route.
- **Functions under test:** `registerAuditTargets`, `auditTargetRouteOf`, `registerEventTargets` and `eventTargetRouteOf`, all imported from the module `src/kernel/record-routes.ts` (aliased as `@/kernel/record-routes.ts` in the import).

## Relationships
The graph lists no neighbors. The file imports only `vitest` and the record-routes module under test, and it exercises that module's public API directly.

## Notes
- Each test calls its `register*` function itself and relies on that for setup. There is no reset hook, so the replace-on-reinstall behavior is what isolates the tests from one another.
- Event names are looked up by family, which appears to be the part before the first `.`, as in `user.registered` mapping to `user`.
- Every lookup is checked against prototype names (`toString`, `constructor`) to confirm that inherited object properties are never returned as routes.
>>>>>>> core
