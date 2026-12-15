---
source: tests/unit/scripts/audit/shallow-candidates.spec.ts
source_sha256: 658316b0d62e04cd42b47ae9fe5bcb012e53bad545e58a1d449c7f95c0f4622f
context_sha256: a3a4d3d5765914fcb5107142d8357165272454da1d94ad0db90eef6a00e25779
generated_at: 2026-12-14T14:56:29.182846+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/shallow-candidates.spec.ts

## Purpose
Unit tests for `findShallowCandidates`, the analysis behind the `code-shape` audit. Each case builds a tiny in-memory TypeScript program, so the expected counts can be verified by eye.

## Key elements
- `ROOT` — the virtual repo root (`/repo`) that all in-memory files live under.
- `analyse(files, scope = ['src'])` — builds a `ts.CompilerHost` backed by a path→text map (with `noLib`, ESNext modules, Bundler resolution, and parent pointers set), creates a program, and returns `findShallowCandidates(program, ROOT, scope)` as a `ShallowReport`.
- `namesOf(entries)` — maps a candidate list to names, or to file paths for file entries.
- `describe('smallAndRare')` — covers which functions are listed:
  - A short function with a small number of callers is listed, with `line`, `bodyLines`, `references` and `referencedFrom`.
  - A renamed import counts as a use.
  - A function with more than two users is left out.
  - An unused function is left out, since dead code is knip's job.
  - A body longer than three lines is left out.
  - A test counts as a user but is never itself listed.
  - Functions inside a module's own `tests` folder are never listed.
- `describe('passThroughs')` — a body that only forwards its own parameters is reported with `forwardsTo` (e.g. `repo.find`, `Math.max`). Partial application, reordering and multi-statement block bodies are not pass-throughs.
- `describe('optionalNeverPassed')` — lists optional or defaulted parameters that no call site supplies. A parameter is excluded once any caller passes it, or when the function is also passed as a callback (e.g. `[1].map(at)`).
- `describe('lazyFiles')` — lists files with one export and one importer, in the shape `{ file, exports, importedBy, published }`. Files with more than two exports are excluded, as are files the module layout requires (`routes.ts` under a module folder).
- `describe('published')` — checks the `published` flag, which marks what a module barrel re-exports:
  - It follows `export *` chains through an intermediate index.
  - A named re-export publishes only that name, not the whole file.
  - An aliased re-export resolves back to the source name.
  - Further cases follow beyond the visible part of the file.

## Relationships
- Imports `findShallowCandidates` and the `ShallowReport` type from `scripts/audit/code-shape/scripts/shallow-candidates.ts`, the only module under test.
- Uses the `typescript` compiler API directly to build the programs that module analyses.

## Notes
- Candidate files are reported with repo-relative paths, while the host maps them to `/repo/...`.
- `createSourceFile(..., true)` is required because the analysis walks up parent pointers.
- Test files are placed outside the analysed scope (a file under `tests/` with scope `['src']`) so they count as references without being listed.
