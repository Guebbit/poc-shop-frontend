---
source: tests/cross-cutting/notes-template.spec.ts
source_sha256: e6de1412130653ae8d9bd758435ecada808c3bb7d4fba6cfaec0b1546eeb8419
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:39:14.975140+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/notes-template.spec.ts

## Purpose
A Vitest guard test for the `notes` template module (tagged `// requires-module: notes`). It checks two things. First, the module docs table in `docs/understand/modules.md` only names files that exist. Second, no module keeps a client-side status transition table, because the server's `actions` flags already list the moves a caller may make and a client copy would drift.

## Key elements
- `ROOT` / `NOTE_ROOT`: the repo root, resolved from the file's own URL, and `src/modules/notes`.
- `sourceFiles(directory, prefix)`: recursively lists non-test `.ts` and `.vue` files as posix-style relative paths. It skips any folder named `tests`.
- Describe block **"the note docs table names real files"**:
  - It reads `docs/understand/modules.md` and slices from the `## The module template` heading.
  - It extracts backticked paths that start with `views/`, `components/`, `composables/` or `domain/`.
  - It asserts that each one exists under `src/modules/notes`.
- Describe block **"no module keeps a status transition table on the client"**:
  - It runs `it.each` over every directory in `src/modules`.
  - For each module it scans `<module>/domain` and fails if any file matches `export const NEXT_STATUSES` or `export const TRANSITIONS`.
  - A module with no `domain/` folder passes, because the read error is swallowed.

## Relationships
The graph shows no dependencies. The file has no imports from other project files. It only reads the filesystem directly, using paths under `src/modules/notes/**` and `src/modules/*/domain/**`.

## Notes
- The export-name regex is a backstop. A comment in the file says lint already refuses the `Record<XStatus, …>` shape, and a regex can only see the export name.
- The docs check slices from the first `## The module template` occurrence. If that heading is missing, `indexOf` returns -1 and the slice starts at the last character, so the check would pass vacuously.
- Only the docs-named prefixes `views/`, `components/`, `composables/` and `domain/` are checked. Other documented paths are ignored.
