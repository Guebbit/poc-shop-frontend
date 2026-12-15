---
source: scripts/contracts/generate-module-registry.ts
source_sha256: 779ed7d442cff8e9e2a01d27be9231590a5846d713a726b77814c819c54bbb79
context_sha256: 70e5334c245a297eabb47978225521f7c5e3c7ac652351fff7fd9df021335426
generated_at: 2026-12-14T09:30:15.495994+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-module-registry.ts

## Purpose
A small `tsx` CLI script, run via `npm run gen:module-registry`, that generates the module registry file (`src/modules.ts`) from the contents of the module folders. With `--check`, it reports drift instead of writing the file. It keeps the generated module registry in sync with `src/modules`.

## Key elements
- `SOURCE_ROOT`: the absolute path of this checkout's `src/`. It is resolved two levels up from `scripts/contracts/` using `import.meta.url`.
- Top-level `writeOrCheck(...)` call: the script's only action. It runs on import/execution and has no exported functions.
  - Target: the module registry file under `src/`.
  - Content: `moduleRegistryFor(src/modules)`.
  - Description label: `'the module folders'`.
  - Regeneration command: `'npm run regenerate'`.

## Relationships
- `scripts/module-registry.ts`: provides `moduleRegistryFor`, which takes the `src/modules` directory and returns the generated file's content.
- `scripts/contracts/generated-file.ts`: provides `writeOrCheck`, which handles writing the file or checking it for drift.

## Notes
- The header comment says the script is run with `npm run gen:module-registry`. The last argument passed to `writeOrCheck` is `'npm run regenerate'`, which is presumably the command shown to users when drift is found. This is not confirmed from this file alone.
- The `--check` flag is not parsed here. Handling of it is presumably inside `writeOrCheck`.
