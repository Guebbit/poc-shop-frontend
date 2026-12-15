---
source: tests/cross-cutting/mutation-safe-imports.spec.ts
generated_at: 2026-12-14T13:39:01.971612+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/mutation-safe-imports.spec.ts

## Purpose
A static guard test that makes sure every import specifier Stryker's `StringLiteral` mutator could break is protected by a `Stryker disable` directive. Without it, an unguarded `` import(`...${x}`) `` or `import.meta.glob(...)` inside the mutation scope would only show up as a confusing dry-run failure in `npm run test:mutation` (`ERR_LOAD_URL` or a parse error naming a file that exists), before any mutant is tested.

## Key elements
- `PROJECT_ROOT`: `process.cwd()`. It is used instead of `import.meta.url` because Vite serves the module under vitest, so that URL is not a `file:` URL.
- `readMutateScope()`: reads `stryker.config.json`'s `mutate` array. It treats `!`-prefixed entries as exclusions and returns the sorted glob matches (`globSync`). The scope comes from the config, so widening `mutate` widens this sweep too.
- `withoutLineComments(source)`: blanks `//` comments but keeps line and column positions. Comments that merely talk about these shapes are not matched.
- `UNSAFE_SPECIFIERS`: two regexes.
  - `import.meta.glob(`.
  - `import(` followed by a template literal. This allows leading block-comment hints and wrapped lines. The comment body uses a per-character lookahead to avoid ReDoS (CodeQL js/redos).
- `isGuarded(lines, line)`: walks upward through the contiguous comment lines (`//`, `*`, `/*`) directly above the specifier. It returns true if any of them contains `Stryker disable`, and false at the first non-comment line.
- `findSpecifiers(file)`: returns each match as a `Specifier` (`file`, `line`, `kind`, `guarded`).
- `mutateScope` and `specifiers`: computed once at module load across all files in scope.
- Tests:
  - A sanity test asserts that at least one `import.meta.glob` and one dynamic-import-template specifier are found, so a broken matcher cannot pass silently.
  - The main test asserts that no specifier is unguarded. Failures are listed as `file:line (kind)`.

## Relationships
It has no dependency-graph neighbors and does not import any project modules. At runtime it only reads files from disk: `stryker.config.json` and the source files its `mutate` globs match.

## Notes
- Plain string `import('./x')` is deliberately not checked, because Stryker already skips strings whose parent is an `import()` call.
- A multi-line explanation above the code is fine, but the comment block must be contiguous and end on the line right before the specifier, because Babel attaches the directive as a leading comment.
- The failure message lists exact lines because the mutation run it protects only reports a sandbox path.
