---
source: scripts/audit/design-manual/scripts/capture-scope.ts
source_sha256: 49f90c9ba0802289e3194d14d4dc2c3f614b02972902c8c4dd75bd954894254f
context_sha256: 4450f57d374bdaf26930cbd61130a582be7def5d9bdcb424b4fc95af1739c03d
generated_at: 2026-12-14T09:27:14.411211+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/capture-scope.ts

## Purpose
Turns the scope argument a person typed into the list of Cypress sweep specs the design-manual capture will run. The capture reuses the existing per-module accessibility sweeps (which already hold routes, roles and `prepare` steps), so a scope is only a choice of which specs to run. The file is pure: the file system and git state are passed in, so tests can stub both.

## Key elements
- `SHELL_SPEC` — path of the shell's own sweep, `tests/e2e/specs/a11y.cy.ts`, which sits outside every module.
- `SHARED_PREFIXES` — `src/app/`, `src/ui/`, `src/styles/`. A `--diff` change under any of these widens the scope to the whole app.
- `ScopeInput` — input shape: `scope`, `modules` (modules that have a sweep), `exists` (repo-relative file check), and optional `changedFiles` (for `--diff`).
- `ScopeResult` — output shape: `specs` (repo-relative, stable order) and `widened` (true when `--diff` hit a shared path).
- `specsOfModule(module, exists)` — returns a module's `a11y.cy.ts` sweep, plus `actions.cy.ts` in the same folder if it exists. `shell` maps to `tests/e2e/specs`. Other modules map to `src/modules/<module>/tests/e2e`.
- `scopeToSpecs(input)` — resolves the scope:
  - empty: the shell plus every module.
  - `--diff`: everything (`widened: true`) if a shared path changed. Otherwise only the modules whose `src/modules/` files changed and that have a sweep.
  - `shell` or a module name: that one.
  - a path containing `/`: the module that owns it, or the shell.
  - anything else throws a `RangeError`.

## Relationships
- Imports `moduleOfSpec` from `capture-matrix.ts` to map a file or path to its owning module name. It is used for both `--diff` files and path scopes. The shell is the fallback owner when the path matches no module.
- `capture.ts` is the neighbor that drives the capture. This file defines the scope-to-specs step it relies on, but its source is not shown here.
- `tests/unit/scripts/audit/capture-scope.spec.ts` is the unit test. The injected `exists` and `changedFiles` inputs exist so it can run without disk or git.

## Notes
- `scopeToSpecs` throws `RangeError` when `--diff` touches no module with a sweep, or when the scope is not a module, `shell`, a path or `--diff`.
- A bare word that isn't a module name is rejected. Only values containing `/` are treated as paths.
- `--diff` ignores changed files outside `src/modules/` unless they fall under a shared prefix. Such files do not widen the scope and do not select any module.
- The `--diff` module list is de-duplicated with a `Set`. Spec order follows the `modules` order for the full scope and the order of changed files for `--diff`.
