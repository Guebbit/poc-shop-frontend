---
source: scripts/eslint/stylesheet-classes.ts
source_sha256: f40b2d03e079a4f453533672a75b5b6623786464cbccdd91a37e5c9d95840ab9
context_sha256: efdffea724e225abc4f3c663a6462f1f53b279a9d1cf4ed05ca5fec59d217a3f
generated_at: 2026-12-14T09:41:43.091512+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/stylesheet-classes.ts

## Purpose
Discovers the app's own CSS classes by reading the stylesheets under `src/`, so the `no-unknown-classes` ESLint rule doesn't need a hand-maintained class list. It separates classes into global ones (valid in any file) and scoped ones (valid only in the SFC that defines them), since a scoped class used elsewhere styles nothing.

## Key elements
- `StylesheetClasses` (interface): result shape. `global` is a set of class names valid everywhere. `scopedByFile` maps an SFC path (relative to the repo root, forward slashes) to the set of classes scoped to it.
- `classesOfCss(css)`: parses CSS with postcss, walks every rule (nested ones included), and returns the unique class names found in selectors. This includes classes inside `:deep(...)`.
- `readStylesheetClasses(root)`: globs `src/**/*.css` (all classes go to `global`) and `src/**/*.vue`. Each SFC is parsed with `vue/compiler-sfc` and its `<style>` blocks are filed through `addBlockClasses`. Returns a `StylesheetClasses`.
- `ignorePatterns(names)`: converts exact class names into sorted, anchored regex strings (`^name$`), in the format the rule's `ignore` option accepts.
- Internal: `addBlockClasses` puts classes from non-scoped blocks into `global`. Classes from scoped blocks are merged into the SFC's `scopedByFile` entry, and no entry is created if the block has no classes. `escapeRegex` escapes regex metacharacters in a class name.

## Relationships
- `tests/unit/scripts/eslint/stylesheet-classes.spec.ts` is the unit test for this module.
- `scripts/eslint/design-config.ts` is a dependency-graph neighbor. The file content shows no import between them, so any link is not visible here.

## Notes
- The class regex `/\.(-?[A-Z_][\w-]*)/gi` is applied to the raw selector text. It matches any `.name` token, and class names starting with a digit are not matched.
- Only `.css` files and `.vue` files under `src/` are scanned. The comment describes `src/styles/*.css`, but the glob is `src/**/*.css`.
- `readStylesheetClasses` returns only the scanned set. The caller must pass it to the rule itself, and this module does not wire anything into ESLint.
- Output of `ignorePatterns` is sorted with `toSorted()`.
