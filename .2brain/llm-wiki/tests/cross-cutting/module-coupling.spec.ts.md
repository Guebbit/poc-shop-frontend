---
source: tests/cross-cutting/module-coupling.spec.ts
generated_at: 2026-12-19T12:01:41.817170+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/module-coupling.spec.ts

## Purpose
A Vitest sweep that enforces module coupling at the backend-operation level. ESLint boundary rules already stop a module from importing a sibling's source. This spec closes the remaining gap: a module calling another module's backend operation through `@api`. It reads the generated `OPERATION_MODULES` map (built from `openapi.yaml`'s `x-module` stamps) and fails if a module calls an operation owned by a module it neither is nor lists in `dependsOn`.

## Key elements
- `SOURCE_ROOT` / `MODULES_ROOT`: `src` and `src/modules`, resolved relative to this file.
- `listFiles(directory)`: recursively collects `.ts` and `.vue` files. It skips any path containing a `tests` folder segment, so a module's own specs don't count as callers.
- `clauseNames(clause)`: parses one `{ … }` import clause. It drops `type` prefixes and `as` aliases.
- `moduleNames()`: the folder names under `src/modules`.
- `apiImportsOf(file)`: uses a regex to find named imports from `"@api"` (including `import type`) and returns the imported names.
- `backendModulesCalledBy(moduleName)`: looks up each `@api` import in `OPERATION_MODULES`. It returns the set of owning modules other than the caller itself. Names missing from the map, such as models and enums, are ignored because only generated functions are in it.
- Tests:
  - "finds modules to check": a canary that at least one module exists.
  - "actually finds cross-module calls": a canary that at least one cross-module call is found in total, so the check can't pass vacuously if the regex, the import path or the name matching breaks.
  - "flags a call to an undeclared backend module": for each module, compares the called owners with `moduleDependsOn[moduleName]`. It expects an empty violations list, with messages like `X calls Y's contract operations, undeclared in dependsOn`.

## Relationships
- `scripts/module-manifest.ts`: provides `moduleDependsOn`, the declared coupling used as the allow-list.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are graph neighbors. This file doesn't import them, and its scan skips module-level `tests` folders.

## Notes
- The scan is static and regex-based, so it only sees named imports written as `import { … } from '@api'` or `"@api"`. Other import forms are not detected.
- A module's own calls are never flagged, because the caller's module name is excluded from the owners.
- The check is only as complete as `OPERATION_MODULES`. An operation not in the map can't be attributed to a module.
