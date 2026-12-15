---
source: tests/unit/scripts/module-registry.spec.ts
source_sha256: 181e9ab5f9ae92e5170e45b39e6d7e181bff82093a90c2cc567bce34d58b5484
context_sha256: 706eba09fa261f31d2c720f3e08fa6261a6b2acf570579f68a9a7937b219ce8c
generated_at: 2026-12-14T15:05:23.666185+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/module-registry.spec.ts

## Purpose
Vitest unit tests for `scripts/module-registry.ts`, which produces the generated module registry: which module folders it lists, in what order, and what it refuses. The tests run against a scratch `src/modules` tree in a temp directory. Freshness of the real generated file is not checked here; that is done by `generate-module-registry.ts --check`, part of `npm run check`.

## Key elements
- `root` — path of a temp directory (`mkdtempSync` under `os.tmpdir()`), created in `beforeEach` and deleted in `afterEach`, so each case gets a fresh tree.
- `addModule(name, options)` — helper that creates `<root>/<name>/`. It writes a `module.ts` unless `moduleTs: false`. It also always writes a second per-module metadata file (named in the test source) containing `tags: [tier:core]` and a `dependsOn` list taken from `options.dependsOn`.
- `describe('renderModuleRegistry')` — takes a list of names directly:
  - It emits an import such as `import adminKey from '@/modules/admin-key/module';`, with the kebab-case name converted to a camelCase identifier.
  - It lists the identifiers in the given order, one per line, inside `[ ... ]`.
  - An empty list renders as `enabledModules: AppModule[] = [];`.
- `describe('moduleRegistryFor')` — takes a modules root directory and reads it from disk:
  - It includes a folder that has a `module.ts`.
  - It leaves out a folder with no `module.ts`.
  - It sorts modules alphabetically, ignoring `dependsOn`. For example, `site` depends on `api-keys` but is still listed last.

## Relationships
- Imports `moduleRegistryFor` and `renderModuleRegistry` from `scripts/module-registry.ts`, and tests only those two functions. Both are asserted against substrings of the generated text, not the whole output.

## Notes
- The tests check output with `toContain` / `not.toContain` on specific snippets, so unrelated formatting changes in the generated file will not fail them. The exact bracketed list layout (`[\n    a,\n    b\n]`, four-space indent) is asserted.
- The title of the `moduleRegistryFor` suite and the header comment mention "what it refuses", but no case here exercises a refusal or error path.
