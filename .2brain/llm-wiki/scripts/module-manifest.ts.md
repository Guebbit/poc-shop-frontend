---
source: scripts/module-manifest.ts
generated_at: 2026-12-19T10:54:27.557306+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/module-manifest.ts

## Purpose
Reads each front-end module's metadata from its `module.yaml` file under `src/modules/<name>/` and exposes it as a manifest. The metadata is the module's tier (a `tier:<name>` tag in `tags`) and its `dependsOn` list of allowed sibling backend modules. The data lives next to each module, so deleting a module folder deletes its metadata and nothing here goes stale.

## Key elements
- `MODULE_TIER_NAMES` / `ModuleTier`: the valid tiers, `empty`, `core` and `shop`.
- `ModuleManifest`: the loader's result shape, with four fields:
  - `folders`: every module folder on disk.
  - `tiers`: tier by module name.
  - `edges`: `dependsOn` by module name.
  - `problems`: one sentence per module whose metadata file is missing or invalid.
- `loadModuleManifest(modulesRoot)`: scans a `src/modules` tree. Folders are processed in sorted order.
  - It never throws on a missing or invalid file. It records the module in `problems` and skips it.
  - A module with no metadata file, a `tags` value that isn't a list of strings, or anything other than exactly one valid `tier:` tag gets a problem entry and no tier.
  - `dependsOn` is recorded only when the list is non-empty.
  - It takes the root as an argument so tests can point it at a scratch tree.
- `moduleFolderNames`, `moduleTiers`, `moduleDependsOn`, `moduleManifestProblems`: the same fields for this checkout's real `src/modules`, loaded once at import time.
- `assertAcyclicModuleEdges(edges)`: a DFS cycle check over a `dependsOn` graph. It throws an `Error` naming the first cycle found, in the form `a -> b -> a`.

## Relationships
- `eslint.config.ts` reads this data for the module-coupling rule and the rule that core may not import shop. The cycle check exists because the per-module lint block only compares a module's own imports against its own list, so mutual edges would pass lint.
- `scripts/module-registry.ts`, the cross-cutting specs and other scripts consume the exports. The specs are `module-groups.spec.ts`, `module-coupling.spec.ts`, `module-map.spec.ts`, `journey-headers.spec.ts` and `route-name-coupling.spec.ts`.
- `module-groups.spec.ts` fails when `problems` is non-empty.
- `tests/unit/scripts/module-manifest.spec.ts` tests the loader and the cycle check against fixture trees and graphs.

## Notes
- `dependsOn` holds backend module names. A value may have no FE folder (for example `addresses` or `audit-logs`, which `account` folds into itself). Keys are always module folders.
- A module calling its own backend counterpart needs no `dependsOn` entry.
- Tags other than `tier:` are free-form, but a non-string tag item is reported as a problem.
- The reasons for each edge are documented on the module's docs page (`docs/modules/<module>.md`), not in this file.
- The module-level exports are computed at import time from the real directory. They throw if `src/modules` is missing, because `readdirSync` is not guarded.
