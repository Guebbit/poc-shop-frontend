---
source: tests/cross-cutting/record-targets.spec.ts
generated_at: 2026-12-19T12:02:43.109988+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/record-targets.spec.ts

## Purpose
A Vitest spec that checks every staff page a module declares for a record (`auditTargets`, `eventTargets`) is a route the full build ships. Each declared route name must resolve in the real app router. The module doc comment also states that no route may be missing for the types the backend can send.

## Key elements
- `router`: a vue-router instance on memory history. It mounts `collectModuleRoutes(enabledModules)` as children of `/:locale` under `RouterView`, so `hasRoute` answers as it does at runtime.
- `DECLARED`: a constant tuple of `[fieldName, entries]` pairs.
  - `auditTargets` holds `Object.entries(collectModuleAuditTargets(enabledModules))`.
  - `eventTargets` holds `Object.entries(collectModuleEventTargets(enabledModules))`, with entries whose value is `false` filtered out.
- Test `finds targets to check`: a canary that expects at least one declared target across both fields. Kernel modules declare targets in every build, so zero means collection broke.
- Test `%s each name a route the build ships`: run through `it.each(DECLARED)`. For each `[type, routeName]` it asserts `router.hasRoute(routeName)` is `true`, with the message `type → routeName`.

## Relationships
- It has no graph neighbors. It imports `collectModuleAuditTargets`, `collectModuleEventTargets` and `collectModuleRoutes` from `@/kernel/registry.ts`, and `enabledModules` from `@/modules`, but these are not tracked as neighbors.
- Uses `vitest` and `vue-router`.
- It exports nothing.

## Notes
- It sits under `tests/cross-cutting`, so it tests a contract across modules rather than any single module.
- Because it uses `enabledModules`, results depend on which modules the build includes. A field that only one module declares can be empty in a stripped build, which is why the canary relies on kernel modules.
- It checks that route names exist. It does not check that the backend's record types are covered.
