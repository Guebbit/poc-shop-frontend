---
source: scripts/module-registry.ts
source_sha256: 039ba0865093ea9e0390ff308cab31150c9aa0ffbb50124203b73e356cf73bd6
context_sha256: 56991033ca8835a2a4ecff364ff06894ffc01c77fb41c41b77ddce19a6eec6bc
generated_at: 2026-12-14T09:45:40.583127+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/module-registry.ts

## Purpose
Generates the text of `src/modules.ts`, the registry of enabled domain modules, from the folders under `src/modules/`. Adding a module means adding a folder and removing one means deleting it, so no hand-maintained list exists.

## Key elements
- `renderModuleRegistry(names)`: takes alphabetical module folder names and returns the full file text. The output has a "GENERATED, do not edit" header, an `AppModule` type import, one default import per module from `@/modules/<name>/module`, and an exported `enabledModules: AppModule[]` array. Folder names become import identifiers by camel-casing hyphenated segments (`admin-key` becomes `adminKey`).
- `moduleRegistryFor(modulesRoot)`: takes a `src/modules`-style directory (the real one or a scratch copy). It gets folder names from `loadModuleManifest(modulesRoot).folders`, keeps only folders containing a `module.ts`, and passes them to `renderModuleRegistry`.

## Relationships
- `scripts/module-manifest.ts`: supplies `loadModuleManifest`, whose `folders` list is the input to `moduleRegistryFor`.
- `scripts/contracts/generate-module-registry.ts`: a neighbor in the dependency graph. The header says the generated file comes from `npm run regenerate`, and this file provides the rendering logic. The exact wiring isn't visible here.
- `tests/unit/scripts/module-registry.spec.ts`: unit tests for this file.

## Notes
- Order is alphabetical on purpose. The header says an order based on `dependsOn` would decide which of two modules splicing the same path prefix wins. This file doesn't sort. It relies on the order of `folders` from the manifest, and `renderModuleRegistry` keeps whatever order it receives.
- Folders without a `module.ts` are skipped silently.
- With no modules, the array renders as an empty `[]`.
- Don't edit `src/modules.ts` by hand. Regenerate it instead.
- See `docs/understand/modules-adding-and-deleting.md`.
