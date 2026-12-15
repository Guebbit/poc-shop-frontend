---
source: tests/cross-cutting/module-file-shapes.spec.ts
source_sha256: bffed4119c7f857114bef7b28fae01f6b59166814788d777bd428f518cecc85c
context_sha256: eb9a7fe900d10a83dacdfd5863daac8f4706b6829d1fc9ccb36fca4e7bd240b9
generated_at: 2026-12-14T13:38:16.318705+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/module-file-shapes.spec.ts

## Purpose
A Vitest sweep that enforces one rule: a module's form schema must not restate a size bound the contract already declares. Bounds from the contract arrive as generated constants, so a numeric literal in a module's `schemas.ts` is a second copy that can drift silently from the backend. The test walks every enabled module's folder to find those files and checks them. The rule is documented in `docs/understand/modules.md`.

## Key elements
- `MODULES_ROOT`: the `src/modules` directory, resolved relative to this test file.
- `walk(directory, base)`: recursively lists files under a directory as sorted paths relative to `base`. It returns `[]` if the directory is missing.
- `filesInModules()`: for each module in `enabledModules`, returns `{ module, file }` pairs for every file in that module's folder.
- `schemaFiles()`: filters those pairs to files named exactly `schemas.ts` (at the module root) and returns each one's repo-relative path (`where`) and its source text.
- `LITERAL_BOUND`: a regex matching `.min`, `.max`, `.length`, `.gte`, `.lte`, `.gt` or `.lt` called with a numeric literal.
- Test `finds the schema files it means to check`: a sanity floor. It requires at least `max(1, floor(enabledModules.length / 3))` schema files, so the sweep can't pass by finding nothing.
- Test `writes no size bound as a number`: collects every literal-bound match and expects the list to be empty. `.min(1)` is exempt.

## Relationships
- Imports `enabledModules` from `@/modules`, so it only checks the modules the current build serves.
- The neighbors `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` and `src/modules/shop-tasks/tests/notices.spec.ts` are module-level tests under the same `src/modules` tree. This file has no direct code link to them. It reads files from the module folders on disk rather than importing from those specs.

## Notes
- `.min(1)` is the only allowed literal. It means "empty means missing" and carries the field's own translated message.
- The check is textual (regex over file contents), not AST-based. Each offending call is reported as `path: call…`.
- Only a top-level `schemas.ts` is inspected. Nested files with the same name are ignored.
- The floor on the number of schema files scales with the number of enabled modules, so builds with fewer modules are held to a lower floor.
