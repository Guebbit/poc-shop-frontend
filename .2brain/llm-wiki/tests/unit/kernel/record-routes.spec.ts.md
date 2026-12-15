---
source: tests/unit/kernel/record-routes.spec.ts
generated_at: 2026-12-14T14:54:02.956176+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/record-routes.spec.ts

## Purpose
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
