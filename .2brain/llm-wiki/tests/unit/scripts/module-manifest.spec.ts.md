---
source: tests/unit/scripts/module-manifest.spec.ts
generated_at: 2026-12-14T15:05:12.924822+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/module-manifest.spec.ts

## Purpose
Vitest unit spec for `scripts/module-manifest.ts`, which loads each module's tier and `dependsOn` and walks the dependency graph. The loader is exercised against a scratch `src/modules` tree built in a temp directory, and the cycle check against fixture graphs. The real module tree is asserted elsewhere (the module-groups cross-cutting spec), and `eslint.config.ts` walks its graph at lint time.

## Key elements
- `root` / `addModule(name, yaml?)` — a per-test temp directory (`mkdtempSync` in `beforeEach`, removed in `afterEach`) and a helper that creates a module folder, writing a per-module YAML manifest file only when `yaml` is given.
- `describe('loadModuleManifest')` — covers:
  - Reading `tiers` and `edges` (`dependsOn`). A module without `dependsOn` is left out of `edges`, and `problems` stays empty.
  - Free-form tags are accepted beside the tier tag. A non-string tag yields the problem `Module "cart" has a "tags" that is not a list of strings.`
  - `tier:empty` is accepted.
  - A module folder with no manifest file yields `Module "<name>" has no module.yaml.` and no tier entry.
  - A table-driven `it.each` of four invalid-tier cases: an unknown tier, no tier tag, no tags at all, and two tier tags. Each yields the same "exactly one tier tag … (tier:empty | tier:core | tier:shop)" problem and no tier entry.
- `describe('assertAcyclicModuleEdges')` — covers:
  - The real `moduleDependsOn` graph passes.
  - A direct two-module cycle and a longer three-module cycle both throw `dependsOn has a cycle`.
  - A value naming no folder of its own (a backend-only module, e.g. `account: ['addresses']`) is allowed.
  - A diamond (shared dependency) is not a cycle.

## Relationships
- Imports `loadModuleManifest`, `assertAcyclicModuleEdges` and `moduleDependsOn` from `scripts/module-manifest.ts`, and tests them.
- The `moduleDependsOn` case runs against the real graph, so it fails if the real graph gains a cycle.

## Notes
- `loadModuleManifest(root)` takes the modules root as a parameter, which is how the tests point it at the temp tree.
- The manifest file is created inside each scratch module folder by the test helper, not read from the repository.
- Problems are returned in `manifest.problems` as strings rather than thrown. Only `assertAcyclicModuleEdges` throws.
- Valid tiers are `empty`, `core` and `shop`.
