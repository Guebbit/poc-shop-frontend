---
source: tests/unit/i18n/locale-parity.spec.ts
generated_at: 2026-12-19T12:17:42.234033+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/i18n/locale-parity.spec.ts

## Purpose
A Vitest spec that guards the i18n dictionaries in two ways. It checks that the English and Italian locale files declare the same leaf keys wherever both exist. It also checks that every literal key passed to a translation call in the source exists in the English dictionaries. Each half asserts a minimum count of what it compared, so a glob that stops matching fails the test instead of passing it silently.

## Key elements
- `read(file)`: reads and parses a locale JSON file into a `Dictionary`.
- `LOCALE_FOLDERS`: `src/locales` plus every `src/modules/*/locales` found by `globSync`.
- `pairOf(folder)`: returns the sorted leaf-path lists for the folder's `en` and `it` locale files (`en.json` and `it.json` inside that folder). It returns an empty array if either file is missing, so single-language folders are skipped.
- `describe('locale parity')`:
  - Asserts at least 2 pairs were found (the app dictionary and one module).
  - Runs one `it.each` case per folder, requiring `onlyEn` and `onlyIt` to both be empty.
- `describe('keys the code reads')`:
  - `OWNED_BY_AN_ABSENT_MODULE`: an allowlist containing `navigation.label-signup`. A shared file reads this key behind a guard (`hasSignUp`) that is false when the module is absent.
  - `known`: all leaf paths from every folder's English dictionary.
  - `literalKeys`: a de-duplicated set of keys extracted by regex from `src/**/*.vue` and `src/**/*.ts`, excluding `*.generated.ts`. The regex matches `t`, `$t`, `tm`, `te` and `rt` calls with a plain quoted string key.
  - Asserts more than 50 keys were found.
  - Asserts every key (outside the allowlist) is either a known leaf or a prefix of one (`leaf.startsWith(key + '.')`).

## Relationships
- Imports `leafPathsOf` and the `Dictionary` type from `scripts/audit/unused-locale-keys/scan.ts`. This is the same leaf-path flattening the unused-key audit uses, so the test and the audit agree on what counts as a key.

## Notes
- Keys built with template interpolation (`${`) are not matched by the regex, so dynamic keys are not checked.
- The regex requires a dotted key starting with a lowercase letter, and it uses a lookbehind to skip method-style calls like `foo.t(`.
- A key that resolves to a subtree (a prefix of leaves) counts as present.
- `globSync` is imported from `node:fs`, and `pairOf` uses it to test whether each file exists.
- Module-owned keys read from shared code must be added to `OWNED_BY_AN_ABSENT_MODULE` if the module can be absent on some tiers.
