---
source: scripts/module-manifest.ts
generated_at: 2026-12-14T09:45:31.020710+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/module-manifest.ts

## Purpose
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
