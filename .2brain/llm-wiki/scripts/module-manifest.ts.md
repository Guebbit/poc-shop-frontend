---
source: scripts/module-manifest.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:45:31.020710+00:00
=======
generated_at: 2026-12-19T06:04:28.171065+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/module-manifest.ts

## Purpose
<<<<<<< HEAD
Builds a manifest of every frontend module under `src/modules/`, reading each module's metadata file (a per-module YAML file named `module.yaml`, which sits beside the module rather than being a repo-level file) for its tier (a single `tier:<name>` tag in `tags`) and its `dependsOn` list of backend module names. Metadata lives beside each module, so deleting a module folder deletes its entry. Problems are collected rather than thrown.

## Key elements
- `MODULE_TIER_NAMES` / `ModuleTier`: the allowed tiers: `empty`, `core`, `shop`.
- `ModuleManifest`: result shape with `folders`, `tiers`, `edges`, and `problems`.
- `loadModuleManifest(modulesRoot)`: scans the module folders (sorted), parses each folder's per-module YAML file with the `yaml` package, and returns a manifest. It takes the root as an argument so tests can use a scratch tree. It never throws on a bad module. It records a problem for each of these cases:
  - the file is missing;
  - `tags` is not a list of strings;
  - the tags do not contain exactly one valid `tier:` tag.

  A module with a problem gets no entry in `tiers` or `edges`. Modules with an empty `dependsOn` are omitted from `edges`.
- `moduleFolderNames`, `moduleTiers`, `moduleDependsOn`, `moduleManifestProblems`: the manifest of this checkout's real `src/modules`, resolved relative to `scripts/` and loaded once at import time.
- `assertAcyclicModuleEdges(edges)`: depth-first cycle check over a `dependsOn` graph. It throws an `Error` naming the first cycle found (`a -> b -> a`).

## Relationships
- `eslint.config.ts` reads the exports for the module-coupling rules and the rule that core may not import shop.
- `scripts/module-registry.ts` is a related script in the same folder.
- The cross-cutting specs (`module-groups`, `module-coupling`, `module-map`, `journey-headers`, `route-name-coupling`) consume the manifest. The module-groups spec fails when `moduleManifestProblems` is non-empty.
- `tests/unit/scripts/module-manifest.spec.ts` tests the loader and the cycle check with scratch trees and fixture graphs.

## Notes
- `dependsOn` values are backend module names, so a value may have no FE folder (e.g. `addresses`, `audit-logs`). Keys are always FE module folders.
- A module needs no entry for its own backend counterpart.
- The cycle check exists because the ESLint per-module block only compares a module's own imports to its own list. It would not catch mutual dependencies such as `cart -> orders` alongside `orders -> cart`.
- Non-tier tags are free-form, but a non-string tag is treated as an error.
- The reasons for each edge are documented in `docs/modules/<module>.md` under "Its neighbourhood".
=======
Loads each frontend module's tier and allowed sibling dependencies from a per-module metadata file, `src/modules/<name>/module.yaml`. The metadata lives with the module folder, so deleting a module deletes its entry and nothing goes stale. It reads the same two fields (the `tier:` tag in `tags`, and `dependsOn`) that the paired backend keeps in its own metadata file.

## Key elements
- `MODULE_TIER_NAMES` / `ModuleTier`: the valid tiers, `empty`, `core` and `shop`. A module declares one as a `tier:<name>` entry in `tags`.
- `ModuleManifest`: the loader's result shape.
  - `folders`: every module folder on disk.
  - `tiers`: tier by module name.
  - `edges`: `dependsOn` by module name.
  - `problems`: one sentence per module whose metadata file is missing or invalid.
- `loadModuleManifest(modulesRoot)`: reads every module folder's `module.yaml` under a given root. It takes the root as a parameter so tests can point it at a scratch tree.
  - Folders are sorted.
  - It never throws on bad input. It records a problem and skips the module.
  - A module is reported in `problems` if it has no `module.yaml`, if `tags` is not a list of strings, or if `tags` doesn't carry exactly one valid `tier:` tag.
  - A module with a problem gets no entry in `tiers` or `edges`. A module with no `dependsOn` gets no entry in `edges`.
- `moduleFolderNames`, `moduleTiers`, `moduleDependsOn`, `moduleManifestProblems`: the manifest of this checkout's real `src/modules`, resolved relative to `scripts/` and loaded once at import time.
- `assertAcyclicModuleEdges(edges)`: a DFS that throws an `Error` naming the first `dependsOn` cycle it finds. It takes `moduleDependsOn` in production and a fixture in tests.

## Relationships
- `eslint.config.ts` reads the manifest for its module-coupling rule and its rule that core may not import shop. The per-module lint block only checks a module's own imports against its own list, which is why the cycle check exists separately.
- `scripts/module-registry.ts`, the cross-cutting specs and the other scripts consume it as well. The header names "the scripts" and "the cross-cutting specs" generally.
  - Each of `module-groups.spec.ts`, `module-coupling.spec.ts`, `module-map.spec.ts`, `journey-headers.spec.ts` and `route-name-coupling.spec.ts` is a neighbor in the dependency graph.
  - The header says only that a non-empty `problems` list fails the module-groups cross-cutting spec.
- `tests/unit/scripts/module-manifest.spec.ts` is the unit spec for this file's loader and cycle check.

## Notes
- `dependsOn` holds backend module names. A value with no FE folder (e.g. `addresses`, `audit-logs`) is fine, because `account` folds the address-book screens into itself. Keys are always FE module folders.
- A module calling its own backend counterpart needs no `dependsOn` entry.
- The reason for each edge is documented on the module's docs page (`docs/modules/<module>.md`, "Its neighbourhood"), with background in `docs/understand/strategic-ddd.md` §2.
- Because the real manifest is built at import time, importing this file reads the filesystem. `loadModuleManifest` throws if `src/modules` doesn't exist (the `readdirSync` call is unguarded).
- Only the tier tag is validated. Other tags are free-form, but a non-string tag item is reported as a problem.
>>>>>>> core
