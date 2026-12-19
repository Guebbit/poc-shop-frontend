---
source: tests/unit/scripts/module-registry.spec.ts
source_sha256: b5ba24bd75756e8f530fefa165435cdef7b715e2bfb84d13574d60724df37b9b
context_sha256: 706eba09fa261f31d2c720f3e08fa6261a6b2acf570579f68a9a7937b219ce8c
generated_at: 2026-12-19T12:29:39.344586+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/module-registry.spec.ts

## Purpose
Unit tests for `scripts/module-registry.ts`, which generates the module registry: which module folders it lists, in what order, and what it refuses. The tests run against a scratch `src/modules` tree in a temp directory. They don't check the real registry file. Its freshness is covered by `generate-module-registry.ts --check`, part of `npm run check:contracts`.

## Key elements
- `root`: path of a fresh temp directory (`mkdtempSync` under the OS tmpdir). It is created in `beforeEach` and removed in `afterEach`.
- `addModule(name, { moduleTs?, dependsOn? })`: test helper that creates `<root>/<name>/`. It writes a `module.ts` unless `moduleTs: false`. It also writes a per-module YAML descriptor file with `tags: [tier:core]` and the given `dependsOn` list.
- `describe('renderModuleRegistry')`: tests the pure renderer, which takes a list of folder names.
  - Each module gets an import such as `import adminKey from '@/modules/admin-key/module';`.
  - The modules appear in the given order in a multi-line array, camel-cased (`adminKey`).
  - An empty input renders `enabledModules: AppModule[] = [];`.
- `describe('moduleRegistryFor')`: tests the function that scans a modules root and returns the rendered text.
  - A folder with a `module.ts` is listed.
  - A folder without a `module.ts` is left out.
  - Modules are listed alphabetically, whatever their `dependsOn` say. Three modules chained by `dependsOn` still render as `apiKeys, notes, site`.

## Relationships
Imports `moduleRegistryFor` and `renderModuleRegistry` from `scripts/module-registry.ts`, the only module under test. It uses no mocks, only real files in the temp directory.

## Notes
- The descriptor file that `addModule` writes always includes a `dependsOn` entry. The ordering test shows that this field doesn't affect the output order.
- The file header mentions what the registry "refuses", but the cases shown here cover only inclusion and ordering. They contain no refusal or error cases.
