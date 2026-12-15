---
source: tests/cross-cutting/record-targets.spec.ts
source_sha256: a858116f2518ae4656178f80e2195acf80663066539db0934c838bbc1bcfaa7b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:39:52.185041+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/record-targets.spec.ts

## Purpose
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
