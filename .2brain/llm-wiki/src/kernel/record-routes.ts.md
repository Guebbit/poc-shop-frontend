---
source: src/kernel/record-routes.ts
source_sha256: 672c6a467db41a8cca59ba1f8db3a75891a8912c1009034e5ccd4e056c11a4ee
context_sha256: 2a4b8df7f33caa848982824cc63f6076fdb403471cffdb2c992a71798564b627
generated_at: 2026-12-14T10:05:51.989088+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/record-routes.ts

## Purpose
Holds the boot-time registry that maps records to the staff page that displays them, for two readers that name records they don't own: the audit log (by target type) and the webhook delivery log (by event family or event name). The enabled modules' `auditTargets` and `eventTargets` are installed once at boot. This is needed because the kernel may not import `@/modules`, and those readers may not import the modules that own the records.

## Key elements
- `registerAuditTargets(targets)` — replaces the module-level audit-target map (target type → route name). The input comes from `collectModuleAuditTargets`.
- `auditTargetRouteOf(type)` — returns the route name declared for an audit row's `targetType`, or `undefined` if no enabled module declares it.
- `registerEventTargets(targets)` — replaces the module-level event-target map (family or exact event name → route name, or `false`). The input comes from `collectModuleEventTargets`.
- `eventTargetRouteOf(eventName)` — returns the route name for the record a parked event was about. Event names have the form `<family>.<what happened>`. It looks up the exact event name first, then the family (the part before the first `.`).

## Relationships
- `tests/cross-cutting/module-map.spec.ts` is the only listed neighbor. The file itself doesn't show how it is used there.
- Per the module docs, the register functions are called once at boot, `collectModuleAuditTargets` and `collectModuleEventTargets` supply their input, and the audit log and webhook delivery log are the readers of the lookup functions.

## Notes
- Both `register*` functions replace the whole map rather than appending, so the last call wins.
- Lookups use `Object.hasOwn`, so inherited keys such as `constructor` are never matched.
- An event target of `false` means the record is gone. `eventTargetRouteOf` returns `undefined` for it, the same as for an undeclared family.
- An exact event name takes precedence over its family, including a `false` entry. A family's page can therefore have gone-record exceptions.
- Before registration the maps are empty, so every lookup returns `undefined`.
