---
source: tests/unit/scripts/eslint/stylesheet-classes.spec.ts
source_sha256: 2aefcb23fa4167a7f557570a1eef83dfd015a1abcb1dd67ecf878020baee9883
context_sha256: f2c954868e860989f9f21459df91b8345272677d71af19a0c5044626a821c501
generated_at: 2026-12-14T15:03:37.914998+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/stylesheet-classes.spec.ts

## Purpose
Vitest unit tests for `scripts/eslint/stylesheet-classes`, which reads the app's own CSS classes so the `no-unknown-classes` lint rule can tell a class the app styles from a typo. A global class is valid everywhere. A scoped class is valid only in its own SFC.

## Key elements
- **`classesOfCss` tests**
  - Collects class selectors from plain selectors, comma lists, `:deep(...)` and rules nested in `@media`. Pseudo-classes such as `:focus-visible` don't affect the result.
  - Ignores numbers in values (`0.5rem`) and type selectors, so those return an empty set.
- **`readStylesheetClasses` tests**
  - Build a throwaway repo root in the OS temp dir. It contains a `src/styles/main.css` file and three fixture SFCs under `src/ui`, written only for the test and not part of the real repository. One fixture has a `<style scoped>` block, one has an unscoped `<style>` block, and one has no style block. The tests call `readStylesheetClasses(root)` once.
  - Assert that CSS files and unscoped `<style>` blocks contribute to `found.global`.
  - Assert that the scoped fixture's classes, including `:deep` ones, go into `found.scopedByFile` under its repo-relative path, and not into `global`.
  - Assert that the unscoped fixture has no `scopedByFile` entry.
- **`ignorePatterns` test**: each name becomes an anchored, regex-escaped pattern. `a.b` gives `^a\.b$`, which does not match `aXb`.

## Relationships
- Imports `classesOfCss`, `ignorePatterns` and `readStylesheetClasses` from `scripts/eslint/stylesheet-classes.ts` and tests them directly.
- The file header names the `no-unknown-classes` rule as the consumer of this module. That rule is not imported or exercised here.

## Notes
- The fixture directory is created with `mkdtempSync` at describe time. It is never cleaned up.
- The tests use `toSorted()`, so set contents are compared order-independently.
