---
source: tests/cross-cutting/a11y-coverage.spec.ts
generated_at: 2026-12-14T13:34:32.718883+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/a11y-coverage.spec.ts

## Purpose
A Vitest spec that makes accessibility-sweep coverage structural and enforced, route by route. Sweeps live in the modules that own the routes (`src/modules/<name>/tests/e2e/a11y.cy.ts`), so there is no central list. This spec reads the source files and fails if a route is declared but no sweep visits it, so a new page without a sweep cannot be merged. It does not run axe. Cypress does the actual auditing.

## Key elements
- `EXEMPT`: set of `path:` strings that are redirects or containers, not pages (`logout`, `helpdesk`, `/`, `/:locale`, the two catch-alls, `/oauth/callback`). Each entry has a comment giving the reason. Adding one is a decision to leave a route unaudited.
- `routePathsIn(source)`: extracts every `path: '...'` literal from a route file. It also reads the `(['about', 'faq', ...] as const).map((page) => ...)` list the shell uses to declare prose pages.
- `LOCALE_PREFIX`: regex alternation built from `supportedLanguages` (imported from `@/i18n`), with the entries escaped.
- `sweptPathsIn(source)`: finds quoted locale-prefixed paths in a sweep file. It strips the locale and any query or hash, so `/en/users/create` becomes `users/create`.
- `routeMatcher(route)`: turns a vue-router path into a `RegExp`. `:id` matches one segment, a trailing `?` makes it optional, and `(.*)` matches anything. Empty routes and Home both resolve to `/`.
- `RoutedUnit`, `moduleUnit`, `routedModules`, `shell`: describe each place that declares routes. A unit holds its routes, the paths its sweep visits, and whether a sweep file exists. Modules are directories under `src/modules` that contain `module.ts`. Routed modules are those that also have `routes.ts`. The shell uses `src/app/router/index.ts` and `tests/e2e/specs/a11y.cy.ts`.
- `unsweptRoutes(unit)`: returns `"unit: route"` for each non-exempt route that no swept path matches.
- Test cases:
  - Non-vacuity: routed modules and routes exist, the shell contains `error/:status/:message?`, and `supportedLanguages` is non-empty.
  - Every routed module has an `a11y.cy.ts`.
  - Every module route is swept.
  - Every shell route is swept.
  - No swept path in a module matches none of that module's routes. A sweep of a renamed or deleted route would otherwise audit a 404 and still pass.
  - No orphaned `a11y.cy.ts` exists in a module without `routes.ts`.

## Relationships
- Imports `supportedLanguages` from `@/i18n` to build the locale-prefix regex.
- It has no dependency-graph neighbors. The module route files and Cypress sweep files it checks are read as plain text from disk, not imported.

## Notes
- Paths are resolved from `process.cwd()`, so tests must run from the repo root.
- Modules without `routes.ts` are exempt by design. `delivery` and `payments` serve no pages of their own.
- The "dead swept path" check skips the shell, because its catch-all makes every path a served one.
- Detection is regex-based. Routes in a form the regexes don't read (not `path: '...'` and not the `map((page)` list) are invisible to the check. The non-vacuity test only partly guards against this.
- Sweep paths are only recognised as quoted strings starting with a supported locale prefix.
- The Cypress sweeps also carry the layout checks described in `docs/build/layout-sweep.md`, so a route with no sweep gets no layout check either.
