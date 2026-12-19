---
source: tests/cross-cutting/a11y-coverage.spec.ts
source_sha256: 1d238486d14aae7be3c59e8af0df6e11a761bb48d9ac034a1042a4e4c5c95760
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:59:21.300811+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/a11y-coverage.spec.ts

## Purpose

A Vitest spec that statically checks that every route the app serves is covered by an accessibility sweep. It reads source files rather than running axe. Real audits run in Cypress, but a sweep that was never written produces no Cypress failure, and this spec catches that case. The sweeps live in the modules that own the routes, so there is no central list to go stale.

## Key elements

- `EXEMPT`: a set of route `path` strings that are redirects or containers, not pages: `logout`, `helpdesk`, `/`, `/:locale`, the two catch-alls and `/oauth/callback`. Each entry has a comment giving the reason. Adding one means choosing to leave a route unaudited.
- `routePathsIn(source)`: extracts every `path: '...'` literal from a route file. It also reads the `(['about', 'faq', ...] as const).map((page) => ...)` list the shell uses for its prose pages.
- `LOCALE_PREFIX`: a regex alternation built from `supportedLanguages` (imported from `@/i18n`), with the entries escaped.
- `sweptPathsIn(source)`: finds quoted locale-prefixed paths in a sweep file, such as `'/en/users/create'`. It strips the locale and any query or hash, leaving `users/create`.
- `routeMatcher(route)`: turns a vue-router path into a `RegExp`. `:param` matches one segment, a trailing `?` makes the segment optional, and `(.*)` matches anything. An empty route matches `/`.
- `readSource(file)`: returns the file's text, or `''` if the file doesn't exist.
- `RoutedUnit`: the shape `{ name, routes, swept, hasSweep }`.
- `moduleUnit(name)`: builds a `RoutedUnit` for a module from its routes file and its a11y sweep file under `src/modules/<name>/`.
- `modules` and `routedModules`: `modules` holds the directories under `src/modules` that contain a `module.ts`. `routedModules` is the subset that also has a `routes.ts`.
- `shell`: the shell as a `RoutedUnit`, built from its own router and its own sweep.
- `unsweptRoutes(unit)`: returns `"<name>: <route>"` for each non-exempt route that no swept path matches.
- Tests in `describe('accessibility coverage')`:
  - Non-vacuity: some routed modules and routes exist, the shell routes contain `error/:status/:message?`, and `supportedLanguages` is non-empty.
  - Every routed module has its own `a11y.cy.ts`.
  - Every module route is swept.
  - Every shell route is swept.
  - No swept path in a module is unserved by that module's routes (shell excluded).
  - No module without `routes.ts` still has an `a11y.cy.ts`.

## Relationships

The dependency graph lists no neighbors. The file's only code import is `supportedLanguages` from `@/i18n`. Otherwise it works by reading source files from disk at test time (module route files, module sweep files, the shell router and the shell sweep), and it has no import-level coupling to them. The header comment notes that layout checks run inside the same sweeps, so this coverage guarantee extends to them.

## Notes

- Coverage is checked per route, not per file. A sweep that visits only a module's list and create pages does not cover `:id` or `:id/edit` routes.
- Modules without a `routes.ts` are exempt by design. The header names `delivery` and `payments` as examples, since they serve no page of their own.
- Paths are read with regexes, so a sweep path must appear as a quoted string starting with a supported locale. A route respelled in a way `routePathsIn` can't parse could slip through, which is why the non-vacuity test exists.
- An empty `supportedLanguages` would make the locale alternation match any leading slash, so the non-vacuity test asserts it is non-empty.
- Tests run from the repo root, because the file uses `process.cwd()` as `ROOT`.
- When a test fails, its assertion output lists the offending `module: path` entries. The fix is to add the path to the sweep or to `EXEMPT`, with a reason.
