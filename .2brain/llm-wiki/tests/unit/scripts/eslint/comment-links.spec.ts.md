---
source: tests/unit/scripts/eslint/comment-links.spec.ts
source_sha256: 7aa3a31c88485364ef5dc1fc895b1bfa6c9f67a7566ee8c80301d3e767757ed7
context_sha256: e4e5ada7bb8de4d47f4734357a19a8101cf313e185c732c39081afcb15fc4319
generated_at: 2026-12-14T15:02:09.839001+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/comment-links.spec.ts

## Purpose
Vitest unit test for the custom ESLint rule `commentLinks` in `scripts/eslint/comment-links.ts`. It checks that the rule reports comments naming a `.ts`/`.tsx` file that git does not track, while ignoring `<placeholder>` paths, URLs and real tracked files.

## Key elements
- **`RuleTester.describe` / `RuleTester.it` assignments**: point ESLint's `RuleTester` at vitest's `describe` and `it`, because vitest has no globals.
- **`tester`**: a `RuleTester` configured with `ecmaVersion: 'latest'` and `sourceType: 'module'`. It uses plain script sources, since the rule reads comments from the token stream and not the AST.
- **`tester.run('comment-links', commentLinks as never, …)`**: runs the cases. The rule is cast to `never` to get past the type mismatch.
  - **Valid cases**:
    - A comment referencing the tracked file `scripts/eslint/comment-links.ts`.
    - A `<paired-backend>/src/app/demo.ts` placeholder path.
    - An `https://example.com/.../gone.ts` URL.
  - **Invalid cases** (each expects a `stale` message ID):
    - A line comment naming a nonexistent file under `src/infrastructure/adapters/`.
    - A block comment naming a nonexistent sibling file by a `./`-relative path, run with an explicit `filename` under `scripts/`.

## Relationships
- Imports the `commentLinks` rule from `scripts/eslint/comment-links.ts` and is its only test here. The `stale` message ID it asserts on must exist in that rule.

## Notes
- The valid case depends on `scripts/eslint/comment-links.ts` actually being tracked by git, since that is the file it references.
- The relative-path case sets an explicit `filename` under `scripts/`, so the `./`-relative reference is resolved relative to that location.
