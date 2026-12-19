---
source: tests/unit/scripts/module-manifest.spec.ts
source_sha256: 2e870840efe0b57fd104307ff2c6f43143cb9a941786a573f33e20601b0378fe
context_sha256: cdd0d50eb76a4e0476c87db72519f98a7b7f92a9d8767bb9efb753458ea4bf5d
generated_at: 2026-12-19T12:29:29.287393+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/module-manifest.spec.ts

## Purpose
Unit tests for `scripts/module-manifest.ts`, which loads each module's tier and `dependsOn` from per-module manifest files and walks the resulting graph for cycles. The loader's refusals are driven by a scratch `src/modules` tree built in the OS temp dir. The cycle check is driven by small fixture graphs. The real module tree is asserted elsewhere, in the module-groups cross-cutting spec. `eslint.config.ts` walks its graph at lint time.

## Key elements
- `root`, `addModule(name, yaml?)`: the scratch modules root, and a helper that creates a module folder. It writes the module's manifest file only when `yaml` is given.
- `beforeEach` / `afterEach`: create a fresh `mkdtempSync` directory per case and remove it afterwards.
- `describe('loadModuleManifest')`:
  - Reads `tiers` and `edges`. A module with no `dependsOn` is left out of `edges`.
  - Accepts free-form tags beside the tier tag. A non-string tag produces a `problems` entry.
  - Accepts `tier:empty`.
  - Reports a module with no manifest file.
  - A table-driven case (`it.each`) checks that an unknown tier, no tier tag, no tags at all, and two tier tags each yield the same "must have exactly one tier tag" problem. The module is then left out of `tiers`.
- `describe('assertAcyclicModuleEdges')`:
  - The real `moduleDependsOn` graph passes.
  - A direct cycle and a longer three-module cycle both throw `dependsOn has a cycle`.
  - A dependency value with no folder of its own is allowed. The example is a backend-only module, `account: ['addresses']`.
  - A diamond (shared dependency) is not a cycle.

## Relationships
- Imports `loadModuleManifest`, `assertAcyclicModuleEdges`, and `moduleDependsOn` from `scripts/module-manifest.ts`, and exercises them directly.
- The "passes the real graph" test runs `assertAcyclicModuleEdges` against the actual exported `moduleDependsOn`. A real cycle would therefore fail this spec as well as lint.

## Notes
- The loader returns `{ tiers, edges, problems }`. It reports malformed modules in `problems` as strings and does not throw. The exact message text is asserted.
- Tier tags are the only tags with meaning (`tier:empty | tier:core | tier:shop`). Other tags are free-form strings.
