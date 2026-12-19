---
source: tests/cross-cutting/module-coupling.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T13:38:00.991263+00:00
=======
generated_at: 2026-12-19T06:27:07.170445+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/module-coupling.spec.ts

## Purpose
<<<<<<< HEAD
A Vitest sweep that checks each module under `src/modules` calls only the backend modules it has declared in `dependsOn`. ESLint boundary rules already block a module from importing a sibling's source (`@/modules/<x>`). They don't catch a module calling another module's backend operation through `@api`. This spec closes that gap by mapping each imported `@api` function to its owning backend module and comparing that to the declared coupling.

## Key elements
- `SOURCE_ROOT` / `MODULES_ROOT`: the `src` folder and `src/modules`, resolved relative to this file.
- `listFiles(directory)`: recursively lists `.ts` and `.vue` files. It skips any path containing a `tests` folder segment, so a module's own specs don't count as callers.
- `clauseNames(clause)`: parses one `{ … }` import clause. It drops `type` prefixes and `as` aliases.
- `moduleNames()`: the folder names directly under `src/modules`.
- `apiImportsOf(file)`: uses a regex to collect every name imported from `"@api"` in a file, including `import type {…}` forms.
- `backendModulesCalledBy(moduleName)`: looks up each imported name in `OPERATION_MODULES` and returns the set of owning modules, excluding the module itself. Type-only exports such as models and enums aren't in the map, so they are ignored.
- Tests:
  - **"finds modules to check"**: a canary that at least one module exists.
  - **"actually finds cross-module calls to check against dependsOn"**: a canary that the total number of cross-module calls is above zero. It stops the main test passing vacuously if the regex, the generated-file path, or the module matching breaks.
  - **"flags a call to an undeclared backend module"**: for each module, any called owner missing from `moduleDependsOn[moduleName]` is reported as `<module> calls <owner>'s contract operations, undeclared in dependsOn`. It expects the violations list to be empty.

## Relationships
- `scripts/module-manifest.ts`: supplies `moduleDependsOn`, the declared coupling that called modules are checked against.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts`: no direct code interaction. It is the kind of module spec that this sweep deliberately excludes, because its path is under a `tests` folder.

## Notes
- The operation-to-module map (`OPERATION_MODULES`) is imported from a generated contract file and is not a graph neighbor.
- Detection is textual: it only matches named imports of the form `import { … } from "@api"` or `'@api'`. Namespace or default imports, re-exports and dynamic imports aren't seen.
- The exclusion applies to any path containing a `/tests/` segment, not only specs.
- The `OPERATION_MODULES[name]` lookup and `moduleDependsOn[moduleName]` are used without further validation. A module missing from `moduleDependsOn` would make `new Set(undefined)` an empty set, so any cross-module call from it counts as a violation.
=======
A cross-cutting Vitest sweep that enforces a module's declared coupling (`dependsOn`) on backend calls. ESLint boundary rules already stop a module importing a sibling's source (`@/modules/<x>`). This spec closes the remaining gap: a module calling another module's backend operation through `@api`. It uses the generated `operation-modules` map (derived from `openapi.yaml`'s `x-module` stamps) to find which backend module owns each operation.

## Key elements
- `SOURCE_ROOT` / `MODULES_ROOT`: resolve `src` and `src/modules` relative to the spec file.
- `listFiles(directory)`: recursively lists `.ts` and `.vue` files and skips any path inside a `tests` folder.
- `clauseNames(clause)`: parses one `{ … }` import clause into names, dropping `type` prefixes and `as` aliases.
- `moduleNames()`: the folder names under `src/modules`.
- `apiImportsOf(file)`: regex-extracts every name imported from `"@api"` (including `import type`).
- `backendModulesCalledBy(moduleName)`: looks up each imported `@api` name in `OPERATION_MODULES` and returns the set of owning modules other than the module itself. Names missing from the map, such as models and enums, are ignored. Only generated functions are in the map.
- Tests:
  - `finds modules to check`: a canary that at least one module exists.
  - `actually finds cross-module calls to check against dependsOn`: a second canary that the total of cross-module calls found is greater than 0. It stops the main test passing vacuously if the regex, the import path or the module matching breaks.
  - `flags a call to an undeclared backend module`: compares each module's called owners with `moduleDependsOn[moduleName]` and expects an empty violation list. Messages read `<module> calls <owner>'s contract operations, undeclared in dependsOn`.

## Relationships
- `scripts/module-manifest.ts`: supplies `moduleDependsOn`, the declared coupling the called modules are checked against.
- The generated operation-to-module map (`OPERATION_MODULES`) is imported from a contracts file that is not a listed neighbor.
- The listed neighbors `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are not imported by this file. Nothing in the file shows an interaction with them.

## Notes
- Specs under any `tests` folder are deliberately not treated as callers. A spec importing `@api` directly is exercising the contract, not the module reaching into another domain.
- Detection is regex-based and only matches named imports of the form `import [type] { … } from "@api"` or `'@api'`. Other import styles, such as default or namespace imports, are not seen.
- A call is attributed to the module whose folder contains the file. A module's calls to its own operations are never violations.
>>>>>>> core
