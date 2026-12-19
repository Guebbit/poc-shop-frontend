---
source: tests/cross-cutting/mutation-safe-imports.spec.ts
source_sha256: 9e4f1317963300834016e2aae3b5bf360252951d1e71677303a15a080989d482
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:02:22.161122+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/mutation-safe-imports.spec.ts

## Purpose
A static guard test that makes sure every import specifier Stryker's `StringLiteral` mutator could break carries a `Stryker disable` directive. Unguarded `import(\`...${x}\`)` or `import.meta.glob(...)` get mutated into an empty string. That makes the instrumented build fail in the mutation dry run (`ERR_LOAD_URL` or a parse error naming a file that exists), which is easy to misread as a broken Stryker setup. This test reports the exact file and line instead.

## Key elements
- `PROJECT_ROOT`: `process.cwd()`. It is used instead of `import.meta.url` because Vite serves the module under vitest, so that URL isn't a `file:` URL.
- `readMutateScope()`: reads `mutate` from `stryker.config.json`. It treats `!`-prefixed entries as excludes, globs the rest with `globSync` and returns a sorted file list.
- `withoutLineComments(source)`: blanks out `//` comments while preserving line count and columns, so comments that mention these patterns aren't matched.
- `UNSAFE_SPECIFIERS`: two regexes.
  - `import.meta.glob(`.
  - `import(` followed by a template literal. It allows leading block-comment hints (such as chunk names) and a wrapped line. The comment body uses a per-character negative lookahead rather than a lazy `[\S\s]*?`, to avoid ReDoS (CodeQL js/redos).
- `Specifier`: interface with `file`, `line`, `kind` and `guarded`.
- `isGuarded(lines, line)`: walks upward from the line before the match through contiguous comment lines (`//`, `*`, `/*`). It returns true if one contains `Stryker disable`, and false at the first non-comment line.
- `findSpecifiers(file)`: finds all matches in one file and maps each to a `Specifier`.
- Tests in `describe('import specifiers inside the mutate scope')`:
  - A sanity test that at least one specifier of each kind is found, so a broken matcher can't pass silently.
  - The main test, which expects the list of unguarded `file:line (kind)` entries to equal `[]`.

## Relationships
None. The file has no graph neighbors and no imports from other project modules. It uses only `node:fs`, `node:path` and `vitest`.

## Notes
- Plain `import('./literal')` is not checked. Stryker's mutator skips strings whose parent is an `import()` call.
- The scope comes from the config at runtime, so widening `mutate` widens this sweep automatically.
- The sanity test requires the scope to contain at least one `import.meta.glob` and one dynamic template import. If the project stops using either, that test fails and needs revisiting.
- Failures are listed by `file:line` rather than counted, because the mutation run itself only reports a sandbox path.
- A directive must sit in a contiguous comment block ending on the line directly above the code.
