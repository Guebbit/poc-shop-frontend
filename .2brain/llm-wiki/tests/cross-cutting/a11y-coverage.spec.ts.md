---
source: tests/cross-cutting/a11y-coverage.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T13:34:32.718883+00:00
=======
generated_at: 2026-12-19T06:25:33.684594+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/a11y-coverage.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
A Vitest spec that statically checks accessibility sweep coverage route by route. It reads source files and does not run axe or a browser. Each module owns its own Cypress a11y sweep. This spec makes a missing or incomplete sweep fail the build, so a new page without one can't be merged.

## Key elements
- **`EXEMPT`**: a set of route `path:` strings that are redirects or containers, not pages. Examples are `logout`, `helpdesk`, `/`, `/:locale`, the catch-alls and `/oauth/callback`. Each has a comment giving the reason.
- **`routePathsIn(source)`**: extracts every `path: '...'` literal from a route file. It also reads the `(['about', 'faq', ...] as const).map((page) => ...)` list used for the shell's prose pages.
- **`LOCALE_PREFIX`**: a regex alternation built from `supportedLanguages` (imported from `@/i18n`), with the entries escaped.
- **`sweptPathsIn(source)`**: finds quoted locale-prefixed paths in a sweep file. It strips the locale prefix and any query or hash.
- **`routeMatcher(route)`**: turns a vue-router path into a `RegExp`. `:param` matches one segment, a trailing `?` makes the segment optional, and `(.*)` matches anything. An empty route (Home) is matched as `/`.
- **`RoutedUnit`, `moduleUnit`, `routedModules`, `shell`**: the units under test. A module is a directory under `src/modules` that has a `module.ts`. It counts as routed if it also has a `routes.ts`. The shell unit uses the shell router and the shell's own sweep.
- **`unsweptRoutes(unit)`**: returns `"unit: route"` for every non-exempt route that no swept path matches.
- **Test cases:**
  - Not vacuous: routed modules and routes exist, the shell contains `error/:status/:message?`, and `supportedLanguages` is non-empty.
  - Every routed module has its own a11y sweep.
  - Every module route is swept.
  - Every shell route is swept.
  - No swept path lacks a serving route, which catches renamed or deleted routes. The shell is excluded because its catch-all serves every path.
  - No a11y sweep remains in a module that has no `routes.ts`.

## Relationships
The file has no dependency-graph neighbors. Its only code import is `supportedLanguages` from `@/i18n`. At run time it reads source files from disk rather than importing them: each module's `module.ts`, `routes.ts` and `tests/e2e/a11y.cy.ts` under `src/modules`, the shell router at `src/app/router/index.ts`, and the shell sweep at `tests/e2e/specs/a11y.cy.ts`. The file header says the layout checks (documented in `docs/build/layout-sweep.md`) run inside the same sweeps, so they inherit this coverage guarantee.

## Notes
- Modules without `routes.ts` (such as `delivery` and `payments`) are exempt by design, because they serve no page of their own.
- Adding to `EXEMPT` means deliberately leaving a route unaudited. Spell the entry exactly as the `path:` appears and document the reason beside it.
- Detection is regex-based. A route declared in a form the regexes don't read, other than the known `.map` page list, goes unseen. The non-vacuous test guards against this only in part.
- Sweeps are assumed to visit paths as quoted strings that start with a locale prefix. A path built any other way is not counted as swept.
- The dead-path check builds its message as `/en/<path>`, whatever locale the sweep actually used.
- Tests run from the repo root, because `ROOT` is `process.cwd()`.
>>>>>>> core
