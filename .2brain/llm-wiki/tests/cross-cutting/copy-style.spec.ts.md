---
source: tests/cross-cutting/copy-style.spec.ts
source_sha256: 47e9b9d94f74e0cd359610f4ed08de4788fe90131cd02e5a3c67f41e90d343c4
context_sha256: 41c81cd3ba0c90eeb0d3bb3472b2ec7b4efdaa3a874e48442092c4bb01820d8e
generated_at: 2026-12-19T11:59:50.270483+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/copy-style.spec.ts

## Purpose
A Vitest spec that enforces the house style of interface copy across every locale JSON file (`src/locales/{en,it}.json` and each `src/modules/<name>/locales/{en,it}.json`). It checks how ellipses, quotes and loading labels are written, and which words the copy avoids. Existing violations are recorded in reasoned allowlists, so new violations fail the test, and so do allowlist entries that no longer hit. The style itself is documented in `docs/understand/content-style.md`.

## Key elements
- **Rules** (`Rule` type), one for each style check:
  - `three-dots`: `...` appears where `…` belongs.
  - `typographic-mark`: any of `’ ‘ “ ” « »`. Straight `'` and `"` are the house style.
  - `loading-label`: a loading key's text doesn't end with `…`. If the text has a `{arg}`, it only needs to contain `…`.
  - `placeholder`: a placeholder key's text lacks `…`.
  - `banned-term`: a word from `COPY_TERMS` appears, matched case-insensitively on word boundaries. The terms are chosen by the locale file name (`en` or `it`).
- **`Violation`**: the rule, file, dotted key, text, and the banned term when there is one.
- **`flatten`**: turns a locale tree into `[dottedKey, string]` pairs, using `a.b[0]` for array items.
- **`lastSegment`, `isLoadingKey`, `isPlaceholderKey`, `hasArgument`**: key and text classifiers.
  - A loading key is `loading`, `loading-state`, `…-loading` or `…-progress`.
  - A placeholder key is `placeholder` or `…-placeholder`.
- **`violationsIn(file, tree)`**: returns every broken rule for each string in one locale file.
- **`localeFiles()`**: lists the locale JSONs that exist on disk, relative to `process.cwd()`.
- **`real`**: the violations found in the actual files.
- **`idOf`**: builds the id `<rule> <file> <key> [term]`.
- **`KNOWN`**: the per-rule allowlist, each with a `why` and its `[file, key, term?]` hits.
  - The `placeholder` list is empty.
  - Most entries are curly quotes, three-dot loading labels, and a few banned terms (`click`, `log in`, `basket`).
- **`knownIds`**: `KNOWN` flattened into id strings. It skips entries under `src/modules/` whose module folder is missing, which covers core-tier builds.
- **`rulesOf(tree, file)`**: test helper that returns the rule names a planted string breaks.
- **`describe('copy-style: the rules fire on a planted string')`**: checks each rule against planted strings. These cover three dots, each typographic mark, straight marks being accepted, and loading and placeholder labels. The rest of the file is not shown here.

## Relationships
- The graph neighbors `tests/cross-cutting/module-map.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are listed as related. Nothing in the visible content shows a direct interaction with either.

## Notes
- Allowlists shrink as strings are fixed. The header says a fixed string must leave its list.
- The `three-dots` and `loading-label` lists overlap on purpose, because the labels are fixed together.
- `kpi-status-loading` and `line-progress` stay on the `loading-label` list because they are not messages about work in flight.
- Tests run from the repo root, since `ROOT = process.cwd()`.
- There is no non-breaking-space rule, because CLDR and `Intl` use a plain space.
