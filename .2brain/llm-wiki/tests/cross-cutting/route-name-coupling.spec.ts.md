---
source: tests/cross-cutting/route-name-coupling.spec.ts
source_sha256: 65e9f6fffa7f46873c762c79e2975ad5354015ed129fa8311950a396fff49a10
context_sha256: f0e8f22e7ccdb5ae0a436f1167e38e45175f3e4d1a7d8e5393ac2e5bcac3a709
generated_at: 2026-12-14T13:40:17.286043+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/route-name-coupling.spec.ts

## Purpose
A Vitest spec that catches a coupling channel the ESLint boundary rules can't see: a module naming another module's route as a string (e.g. `router.push({ name: 'UserTarget' })`). `vue-router` throws on an unresolved name. So a module that names a sibling's route without a declared `dependsOn` coupling or a `hasRoute` guard breaks at runtime once that sibling is removed from the build. The spec scans source text rather than a mounted app.

## Key elements
- `routeNamesOf` – recursively collects string route names from a `RouteRecordRaw[]` tree.
- `SHELL_ROUTE_NAMES` – `Home` and `Error`, which any module may name.
- `ownRouteNames` – map of module name to the route names it declares (from `enabledModules`).
- `everyRouteName` – the set of all route names in this build. Quoted literals are only checked if they land in this set, which filters out CSS classes, translation keys and similar strings.
- `allowedRouteNamesOf(moduleName)` – a module's own routes, the shell's routes, and the routes of siblings listed for it in `moduleDependsOn`.
- `listFiles` – globs `.ts`/`.vue` files under a directory, excluding paths containing `/tests/`.
- `isGuarded` – true if the source has `hasRoute('Name'` or `linkIfRouted(`/`localizedLinkIfRouted(` naming the same literal.
- `declaresNotices` – detects a type import of `AppNotice` or `NoticeTarget`, from `@/modules/notifications` or a relative `notice-registry`.
- `sweptText` – strips declarations that are guarded by construction before scanning:
  - `route: 'X'` in notice-declaring files;
  - `auditTargets`/`eventTargets` maps;
  - the argument to `registerRecordRoutes({...})`;
  - `devBlocks: import.meta.env.DEV ... : undefined,`.
- `routeNameReferencesIn` – finds deduplicated single- or double-quoted PascalCase literals that match a real route name. It deliberately ignores `name:` keys, because `linkIfRouted` callers pass the name positionally. Backtick text is ignored.
- `unguardedIn(source, allowed)` – references that are neither allowed nor guarded.
- Tests:
  - Two canaries: modules exist, and the sweep finds at least one cross-module reference, so it can't pass vacuously.
  - The main sweep, which asserts there are no unguarded, undeclared references in any module's files.
  - Unit tests of the notice and `registerRecordRoutes` exemptions, including that the same route named elsewhere in the file is still flagged.

## Relationships
- `scripts/module-manifest.ts` – provides `moduleDependsOn`, the declared couplings that widen each module's allowed route names.
- `@/modules` – supplies `enabledModules` (names and `routes`).
- `src/modules/shop-tasks/tests/notices.spec.ts` and `tests/unit/scripts/pairing/paired-backend-path.spec.ts` are graph neighbors. Nothing in this file references them directly.

## Notes
- Detection is textual and permissive. A guard is recognised by regex on the same literal anywhere in the file, not by evaluating the call.
- `listFiles` excludes any path with `/tests/`, so specs aren't swept.
- The sweep reads `src/modules/<name>` relative to the working directory, so it assumes the repo root as cwd.
