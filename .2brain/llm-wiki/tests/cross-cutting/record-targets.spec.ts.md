---
source: tests/cross-cutting/record-targets.spec.ts
<<<<<<< HEAD
source_sha256: a858116f2518ae4656178f80e2195acf80663066539db0934c838bbc1bcfaa7b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:39:52.185041+00:00
=======
generated_at: 2026-12-19T06:28:00.781889+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/record-targets.spec.ts

## Purpose
<<<<<<< HEAD
A Vitest cross-cutting test that checks every staff page a module declares for a record (`auditTargets` and `eventTargets`) resolves to a route the full build actually ships. It builds the real app router from the enabled modules, so `hasRoute` answers as it would at runtime.

## Key elements
- `router`: a vue-router instance using `createMemoryHistory` and a single `/:locale` route (component `RouterView`). Its children are `collectModuleRoutes(enabledModules)`.
- `DECLARED`: pairs each field name (`'auditTargets'`, `'eventTargets'`) with its `[type, routeName]` entries from `collectModuleAuditTargets` and `collectModuleEventTargets`. Event-target entries whose value is `false` are filtered out.
- Test `finds targets to check`: a canary asserting that at least one target is declared across both fields. The kernel's own modules declare targets in every build, so an empty result would mean collection broke, not that the build is small.
- Test `%s each name a route the build ships` (`it.each(DECLARED)`): for each declared `[type, routeName]`, asserts `router.hasRoute(routeName)` is `true`. The failure message reads `type → routeName`.

## Relationships
- It has no graph neighbors. Its only dependencies are the `collectModuleAuditTargets`, `collectModuleEventTargets` and `collectModuleRoutes` helpers and `enabledModules` from `@/modules`, which supplies the module set under test.

## Notes
- The test checks the build that is actually enabled. A field that only one module declares can be empty in a stripped build, which is why the canary is a combined count across both fields.
- Despite the module doc's mention of types the backend can send, this file only checks that declared route names exist. It does not compare them against a list of backend types.
=======
A Vitest spec that checks every staff-page route name that a module declares for a record (`auditTargets` and `eventTargets`) is a route the full build actually registers. It guards against modules pointing at routes that don't exist. The module doc also states the aim that no route is missing for the record types the backend can send. The test only checks the declared names, not backend type coverage.

## Key elements
- **`router`**: a real vue-router instance on memory history. It has a `/:locale` parent using `RouterView`, and its children come from `collectModuleRoutes(enabledModules)`. This makes `hasRoute` behave as it does at runtime.
- **`DECLARED`**: a constant of `[fieldName, [type, routeName][]]` pairs for `auditTargets` and `eventTargets`. It is built with `collectModuleAuditTargets` and `collectModuleEventTargets` over `enabledModules`. Event-target entries whose value is `false` are filtered out.
- **`finds targets to check`**: a canary test asserting that at least one target is declared overall. The kernel's own modules always declare targets, so an empty result means collection broke rather than that the build is small.
- **`%s each name a route the build ships`**: an `it.each` over `DECLARED`. For each `type → routeName` it asserts `router.hasRoute(routeName)` is `true`.

## Relationships
- It has no related files in the dependency graph.
- It imports `collectModuleAuditTargets`, `collectModuleEventTargets` and `collectModuleRoutes` from `@/kernel/registry.ts`, and `enabledModules` from `@/modules`. The module set `enabledModules` is the current build's modules.

## Notes
- The tests run against whichever modules are enabled in the current build. A field that only one module declares can legitimately be empty in a stripped build, so the per-field check can pass with no entries. The canary only requires at least one target across both fields.
- Targets set to `false` in `eventTargets` are skipped, since that value means no route is declared.
>>>>>>> core
