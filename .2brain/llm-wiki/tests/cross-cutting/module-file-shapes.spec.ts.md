---
source: tests/cross-cutting/module-file-shapes.spec.ts
source_sha256: bffed4119c7f857114bef7b28fae01f6b59166814788d777bd428f518cecc85c
context_sha256: f0e0550fef37806be4926613ab64c2421e1fe195e4e5358ef26fe5981a4eaa61
generated_at: 2026-12-19T12:01:48.061340+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/module-file-shapes.spec.ts

## Purpose
A Vitest sweep that walks every enabled module's folder and enforces that form schemas (`schemas.ts`) don't hardcode size bounds the backend contract already declares. Contract bounds arrive as generated constants, so a numeric literal in a schema would be a second copy that can silently drift from the backend. See `docs/understand/modules.md`.

## Key elements
- `MODULES_ROOT`: absolute path to `src/modules`, resolved relative to this test file.
- `walk(directory, base)`: recursively lists files under a directory as sorted relative paths. It returns `[]` if the directory doesn't exist.
- `filesInModules()`: for each module in `enabledModules` (imported from `@/modules`), returns `{ module, file }` pairs for every file in that module's folder.
- `schemaFiles()`: keeps only files named exactly `schemas.ts` at a module's root. It returns each file's repo-relative path (`where`) and its source text.
- `LITERAL_BOUND`: regex matching `.min/.max/.length/.gte/.lte/.gt/.lt(<number>`.
- Test `finds the schema files it means to check`: a sanity floor. At least `max(1, floor(enabledModules.length / 3))` schema files must be found.
- Test `writes no size bound as a number`: collects every literal bound match across schema files and expects the list to be empty. Each failure is reported as `path: call…`.

## Relationships
- Depends on `enabledModules` from `@/modules` to decide which module folders to scan.
- Reads module source files directly from disk and doesn't import them.
- The graph neighbors (`use-dictionary-aggregation.spec.ts`, `notices.spec.ts`, `waves.spec.ts`) are other spec files. This file doesn't call into them.

## Notes
- `.min(1)` is the only allowed literal. It means "empty means missing" and carries the field's own translated message.
- The scan only looks at `schemas.ts` directly under a module folder, not at schema files in subfolders.
- The floor in the first test scales with the number of enabled modules, so builds that serve fewer modules are held to a smaller minimum.
- The regex needs a digit right after the opening parenthesis (optional leading whitespace). Bounds passed as identifiers or constants aren't matched, which is the intended pattern.
