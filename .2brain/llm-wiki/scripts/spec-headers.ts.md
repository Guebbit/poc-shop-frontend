---
source: scripts/spec-headers.ts
source_sha256: e1db6850dbe39fd86ae327faa1ee2a063e829a0e9464ee02ee46493d4ed4cf54
context_sha256: ead144a5454624f85d72260f576ee463d2c2de858684ef640b1a6141a037abd6
generated_at: 2026-12-19T10:56:54.833799+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/spec-headers.ts

## Purpose
Defines the `// requires-module: a, b` header that cross-module specs carry, and checks that the headers are valid. The header records which modules' data a spec borrows, which imports can't show. It also gives a starting point for removing a module by hand (`git grep "requires-module:.*\bnotes\b"`). See `docs/understand/modules-adding-and-deleting.md`.

## Key elements
- `REQUIRES_MODULE` (private regex): matches the first `// requires-module: …` line in a file. It is multiline and takes the rest of the line as the value.
- `requiredModules(source)` (private): splits the header value on commas, trims each name, and drops `none`. It returns `undefined` if the file has no header. `none` gives an empty list, so a deliberately empty header differs from a missing one.
- `walkTypeScript(directory)` (private): recursively lists `.ts` files. It returns an empty list if the directory doesn't exist.
- `scannedSpecFiles(repoRoot)` (exported): every `.ts` file under `tests/e2e/specs/`. It is exported so a spec can compare its count with an independent glob and reject a scan that found nothing.
- `headerProblems(repoRoot, knownModules)` (exported): returns one sentence per problem, and an empty array when all headers are sound. It fails closed in two ways:
  - A spec whose path contains `/journeys/` and has no header is reported.
  - A header naming a module not in `knownModules` (every module name that exists) is reported.

## Relationships
- `tests/unit/scripts/spec-headers.spec.ts` is the unit test for this module. It most likely exercises `headerProblems` and `scannedSpecFiles`.
- `tests/cross-cutting/journey-headers.spec.ts` is the likely repo-wide check that runs `headerProblems` against the real checkout.
- `src/modules/shop-tasks/tests/notices.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are graph neighbors. Nothing in this file shows how they interact with it. They may carry or reference `requires-module` headers.

## Notes
- Only the first header line in a file is read (the regex is not global).
- Only files under `tests/e2e/specs/` are scanned. Only paths containing `/journeys/` must have a header. Other specs are checked only if they have one.
- Paths in messages are repo-relative with forward slashes on every platform.
- The ESLint `regexp/no-super-linear-backtracking` rule is disabled on the regex. The input is a repo-authored header line, not untrusted input.
