---
source: scripts/audit/design-manual/scripts/capture-scope.ts
source_sha256: 49f90c9ba0802289e3194d14d4dc2c3f614b02972902c8c4dd75bd954894254f
context_sha256: f6026369f8654e77fdc31a9fc0352610ee0c4f001b09c77fc09d28bb719f1477
generated_at: 2026-12-19T10:46:17.419536+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/capture-scope.ts

## Purpose
Turns the scope argument a person typed into the list of Cypress sweep specs the design-manual capture runs. The capture reuses the existing module accessibility sweeps, which already hold every route, role and `prepare` step, so a scope is only a choice of which specs to run. The file is pure: the file system and git state are passed in, so tests can substitute both.

## Key elements
- `SHELL_SPEC`: the shell's own sweep, `tests/e2e/specs/a11y.cy.ts`, which sits outside every module.
- `SHARED_PREFIXES`: `src/app/`, `src/ui/` and `src/styles/`. A `--diff` change under any of them widens the scope to the whole app.
- `ScopeInput`: the input shape.
  - `scope`: the typed argument.
  - `modules`: the modules that have a sweep.
  - `exists`: a file-existence callback.
  - `changedFiles`: optional, used for `--diff`.
- `ScopeResult`: `{ specs, widened }`. `specs` are repo-relative paths in a stable order. `widened` is true when a `--diff` reached a shared path.
- `specsOfModule(module, exists)`: returns the module's `a11y.cy.ts` sweep. For `shell` it uses `SHELL_SPEC` in `tests/e2e/specs`, and for any other module it uses `src/modules/<m>/tests/e2e`. It adds `actions.cy.ts` from the same folder only if `exists` says the file is there.
- `scopeToSpecs(input)`: resolves the scope in this order:
  - Empty: the shell plus every module.
  - `--diff`: everything (`widened: true`) if any changed file is under a shared prefix. Otherwise only the modules touched under `src/modules/` that have a sweep.
  - `shell` or a module name: that one.
  - A path containing `/`: the module that owns it, or the shell if the owner resolves to `shell`.
  - Anything else: throws `RangeError`.

## Relationships
- Imports `moduleOfSpec` from `capture-matrix.ts` to map a file or spec path to its owning module. It is used for both `--diff` changed files and path scopes.
- `capture.ts` is a neighbor in the graph, presumably the capture entry point that supplies the real `exists`, module list and git changes. Its code isn't shown here.
- `tests/unit/scripts/audit/capture-scope.spec.ts` is the unit test. The injected `exists` and `changedFiles` exist so it can run without disk or git.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is also linked in the graph. Nothing in this file shows how.

## Notes
- `RangeError` is thrown in two cases. One is an unrecognized scope. The other is a `--diff` whose changes touch no module with a sweep.
- The `--diff` shared-path check runs before the module check, so one shared change overrides module-specific narrowing.
- In `--diff`, only files starting with `src/modules/` are mapped to modules. Changes elsewhere, such as the shell's own files, don't select the shell unless they fall under a shared prefix.
- A path scope is accepted only if it contains `/`. A bare unknown word is rejected even if `moduleOfSpec` would map it to something.
