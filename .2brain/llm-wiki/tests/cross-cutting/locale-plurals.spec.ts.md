---
source: tests/cross-cutting/locale-plurals.spec.ts
source_sha256: 94df7b968df7de2b449601321e199c178468fd29eb1830ea1d23ac65bc80f6b1
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:37:46.743228+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/locale-plurals.spec.ts

## Purpose
A Vitest guard that enforces pluralization of counted messages in the app's i18n setup. It checks two things: every locale message containing `{count}` is a vue-i18n plural (`one | many`) in every locale, and every `t()` call that passes `count` also passes the plural number as its third argument. Without that third argument, vue-i18n picks the last plural form regardless of count, so "1 order" would read "1 orders".

## Key elements
- `localeFiles()` – lists existing `src/locales/{en,it}.json` and `src/modules/<name>/locales/{en,it}.json` files.
- `flatten(value, key)` – flattens a locale JSON tree into `[dottedKey, string]` pairs.
- `singularCounts(files)` – returns `<file> <key>` for each message with `{count}` but no `|`.
- `sourceFiles(directory)` – recursively lists `.ts` and `.vue` files under `src/`. It skips `tests` directories and `.generated.` files.
- `CLOSERS` – maps each opening bracket to its closing bracket.
- `argumentsAt(text, start)` – splits a call's top-level arguments from source text. It tracks bracket nesting and skips quoted strings, including backslash-escaped quotes.
- `countsWithoutPlural(file, text)` – finds `t(` calls whose second argument is an object literal containing `count` but which have no third argument. It returns `<file>:<line>` for each.
- The `describe('locale plurals')` block has four tests:
  - Locale messages with `{count}` must be plural.
  - `t()` calls passing `count` must also pass the plural number.
  - Sanity check that more than 10 locale files and more than 100 source files are found, so an empty scan can't pass.
  - Unit cases for `countsWithoutPlural`: a multiline call is flagged, and calls with a third argument, without `count`, or with a template-literal key are not.

## Relationships
None. The file is self-contained and uses only `vitest` and Node's `fs` and `path`. It reads the repo's locale JSON and `src/` sources directly from disk, relative to the working directory.

## Notes
- Tests must run from the repo root, because `ROOT` is `process.cwd()`.
- Only the `en` and `it` locales are checked.
- Detection is regex and text based, not AST based. It matches `\bt\(`, and only flags calls whose second argument starts with `{` and contains `count` as a key.
- The third-argument check only counts arguments. It does not verify that the argument is the right number.
- Origin of the rule: Emil Kowalski's `break-ui` skill (a count of exactly 1), plus the vue-i18n pluralization guide.
