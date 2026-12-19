---
source: tests/cross-cutting/locale-plurals.spec.ts
source_sha256: 94df7b968df7de2b449601321e199c178468fd29eb1830ea1d23ac65bc80f6b1
context_sha256: 75908159e6cd46790918ac6fd9aa511b63eded08338206754bbb063897f4d570
generated_at: 2026-12-19T12:01:29.691261+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/locale-plurals.spec.ts

## Purpose
A Vitest spec that enforces plural correctness for counted messages in the app's i18n. It checks that every locale message containing `{count}` is a vue-i18n plural (`one | many`) in every locale. It also checks that every `t()` call passing `count` also passes the plural number as its third argument. Without that argument, vue-i18n always picks the last plural form, so "1 order" would read "1 orders".

## Key elements
- `localeFiles()` returns the existing `src/locales/{en,it}.json` files and each `src/modules/<name>/locales/{en,it}.json`.
- `flatten()` turns a locale tree into `[dottedKey, string]` pairs.
- `singularCounts(files)` returns `<file> <key>` for every message that contains `{count}` but no `|`.
- `sourceFiles(directory)` recursively lists `.ts` and `.vue` files under `src/`. It skips directories named `tests` and any file with `.generated.` in its name.
- `CLOSERS` maps each opening bracket to its closing bracket.
- `argumentsAt(text, start)` is a small scanner that splits a call's top-level arguments from just after its `(`. It skips quoted strings (`'`, `"`, backtick) whole and tracks nested brackets.
- `countsWithoutPlural(file, text)` finds each `t(` call. It returns `<file>:<line>` when the second argument is an object literal containing `count` and the call has no third argument.
- Tests:
  - Every `{count}` message has a plural form.
  - Every `t()` call with a count passes the plural number.
  - A sanity check that more than 10 locale files and more than 100 source files are found, so an empty scan cannot pass.
  - Fixture cases for `countsWithoutPlural`: a multi-line call is flagged, and calls with a third argument, without `count`, or with a template-literal key are not.

## Relationships
The listed neighbor, `tests/unit/scripts/mutation/ci/waves.spec.ts`, is not imported or referenced in this file's content. The only link visible here is that both are Vitest specs. This file's real dependencies are `vitest`, `node:fs`, `node:path`, and the repo's `src/` locale and source files, which it reads relative to the current working directory.

## Notes
- Tests must run from the repo root, because `ROOT` is `process.cwd()`.
- Only the `en` and `it` locales are checked.
- The `t()` detection is regex and scanner based, not an AST. It matches `\bt\(` and only inspects an object-literal second argument that has `count` as a key (`/[{,]\s*count\b/`).
- A shorthand such as `{ count }` counts as passing `count`.
- A `count` passed through a variable rather than an inline object is not detected.
- The scanner handles escaped quotes but not comments or regex literals.
- The source rationale cites Emil Kowalski's `break-ui` and the vue-i18n pluralization guide.
