---
source: scripts/spec-headers.ts
<<<<<<< HEAD
source_sha256: e1db6850dbe39fd86ae327faa1ee2a063e829a0e9464ee02ee46493d4ed4cf54
context_sha256: 6b169f454c44e5697b9f2f3774f8b0e62dd4c4e95ebf7596a718e0e82a2bbaad
generated_at: 2026-12-14T09:47:47.676530+00:00
=======
generated_at: 2026-12-19T06:06:47.326154+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/spec-headers.ts

## Purpose
<<<<<<< HEAD
Defines the `// requires-module: a, b` header that cross-module e2e specs carry, and the check that keeps those headers accurate. The header records which modules' data a spec borrows, which imports cannot show. It lets someone removing a module start from `git grep "requires-module:.*\bnotes\b"`. See `docs/understand/modules-adding-and-deleting.md`.

## Key elements
- `REQUIRES_MODULE` (private regex): matches a `// requires-module:` line at the start of a line, in multiline mode, and captures the rest of the line. It carries an eslint-disable for `regexp/no-super-linear-backtracking`, justified because the input is repo-authored.
- `requiredModules(source)` (private): returns the module names listed in a spec's header, or `undefined` if there is no header. Names are comma-split and trimmed, and `none` is filtered out, so `none` yields `[]`.
- `walkTypeScript(directory)` (private): recursively lists every `.ts` file under a directory. A missing directory yields an empty list.
- `scannedSpecFiles(repoRoot)` (exported): every `.ts` file under `tests/e2e/specs/`. It is exported so a spec can compare its count against an independent glob and reject a scan that found nothing.
- `headerProblems(repoRoot, knownModules)` (exported): returns one sentence per problem, or an empty array when all headers are sound. It reports two kinds of problem:
  - A file whose relative path contains `/journeys/` has no header (`none` counts as a header).
  - A header names a module that is not in `knownModules`.

## Relationships
- `tests/unit/scripts/spec-headers.spec.ts` is the unit test for this module. The `scannedSpecFiles` export exists for the kind of sanity check described above.
- `tests/cross-cutting/journey-headers.spec.ts` and `src/modules/shop-tasks/tests/notices.spec.ts` are neighbors in the dependency graph. Their contents are not visible here, so the exact use of these exports is not documented in this file.

## Notes
- Specs outside `/journeys/` may omit the header without error. Only a header that is present gets its module names validated.
- Only the first header match in a file is read, because the regex is not global.
- Paths are normalized to forward slashes before the `/journeys/` check and before they appear in messages.
- `knownModules` is supplied by the caller. The doc comment describes it as "every module name that exists", but this file does not read the module list itself.
=======
Defines the `// requires-module: a, b` header that cross-module specs carry, and the check that keeps it accurate. The header is a one-line fact that imports cannot show: which modules' data a spec borrows. It also gives a starting point when removing a module by hand (`git grep "requires-module:.*\bnotes\b"`). Further guidance is in `docs/understand/modules-adding-and-deleting.md`.

## Key elements
- `REQUIRES_MODULE` (private regex): matches a `// requires-module: …` line anywhere in a spec (multiline flag).
- `requiredModules(source)` (private): returns the comma-separated names from the header, trimmed. `none` is filtered out, so it yields `[]`. It returns `undefined` when the spec has no header.
- `walkTypeScript(directory)` (private): recursively lists `.ts` files, and returns `[]` if the directory does not exist.
- `scannedSpecFiles(repoRoot)` (exported): every `.ts` file under `tests/e2e/specs/`. It is exported so a spec can compare the count against an independent glob and reject a scan that found nothing.
- `headerProblems(repoRoot, knownModules)` (exported): returns one sentence per problem, or an empty array if all headers are sound. It reports two kinds of problem:
  - A spec whose path contains `/journeys/` has no header (`none` counts as a header).
  - A header names a module that is not in `knownModules`.

## Relationships
- `tests/unit/scripts/spec-headers.spec.ts` is the unit test for this module.
- `tests/cross-cutting/journey-headers.spec.ts` is the likely consumer of `headerProblems` and `scannedSpecFiles`. It would run the check against the real repo.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is a graph neighbor. The file content does not show how the two interact.

## Notes
- The check fails closed in both directions: a missing header in `journeys/` and a header naming a nonexistent module both count as problems.
- Specs outside `journeys/` may omit the header, but if they have one, its module names are still validated.
- Only the first matching header line in a file is read.
- Paths in messages are repo-relative with `/` separators, whatever the OS.
- `none` is deliberate: it distinguishes a spec that needs no module from one where the header was forgotten.
- `knownModules` is documented as every module name that exists (the `module.yaml` folders); the caller supplies it.
>>>>>>> core
