---
source: tests/cross-cutting/locale-plurals.spec.ts
source_sha256: 94df7b968df7de2b449601321e199c178468fd29eb1830ea1d23ac65bc80f6b1
<<<<<<< HEAD
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:37:46.743228+00:00
=======
context_sha256: 75908159e6cd46790918ac6fd9aa511b63eded08338206754bbb063897f4d570
generated_at: 2026-12-19T06:26:54.705657+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/locale-plurals.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
A Vitest guard that keeps count-bearing messages grammatically correct ("1 order", never "1 orders"). It scans the app's locale JSON files and its source files, and fails if a `{count}` message lacks a vue-i18n plural form. It also fails if a `t()` call passes `count` without the plural number as its third argument. The rules come from Emil Kowalski's `break-ui` guidance and the vue-i18n pluralization docs.

## Key elements
- `localeFiles()`: lists `src/locales/{en,it}.json` plus `src/modules/<name>/locales/{en,it}.json`, keeping only files that exist.
- `flatten()`: turns a locale tree into `[dottedKey, string]` pairs.
- `singularCounts(files)`: returns `<file> <key>` for each message that contains `{count}` but no `|`.
- `sourceFiles(directory = 'src')`: recursively lists `.ts` and `.vue` files under `src/`. It skips directories named `tests` and any file with `.generated.` in its name.
- `CLOSERS`: maps each opening bracket to its closing one.
- `argumentsAt(text, start)`: a small hand-written parser. It returns the top-level arguments of a call, tracking bracket nesting and skipping quoted strings (including backtick and escaped quotes), so commas inside strings or brackets don't split arguments.
- `countsWithoutPlural(file, text)`: finds every `t(` call. It flags `<file>:<line>` when the second argument is an object literal containing `count` and the call has no more than two arguments.
- Tests:
  - Every `{count}` message has a plural form.
  - Every `t()` call that passes a count also passes the plural number.
  - A sanity check on scan size: more than 10 locale files and more than 100 source files.
  - Unit cases for the detector: a multi-line call is flagged; calls with a plural number, with no `count`, or with a template-literal key are not.

## Relationships
The graph lists `tests/unit/scripts/mutation/ci/waves.spec.ts` as a neighbor. This file does not import it or share any code with it. It is self-contained and uses only `vitest`, `node:fs` and `node:path`.

## Notes
- Paths resolve against `process.cwd()`, so tests must run from the repo root.
- Detection is regex and text based, not AST based. It matches `\bt\(` and requires the second argument to start with `{` and contain `count` as a key. A call that passes its options through a variable is not caught.
- Only the `en` and `it` locales are checked.
- The "reads the real files" test stops an empty or misconfigured scan from passing silently.
>>>>>>> core
