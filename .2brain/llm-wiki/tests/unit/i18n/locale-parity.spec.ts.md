---
source: tests/unit/i18n/locale-parity.spec.ts
generated_at: 2026-12-14T14:42:43.888635+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/i18n/locale-parity.spec.ts

## Purpose
A Vitest spec that keeps the English and Italian locale dictionaries in step and checks that the code only reads keys that exist. It has two halves. Each half asserts a minimum count of what it compared, so a glob that stops matching fails the test instead of passing silently.

## Key elements
- `read(file)`: parses a locale JSON file into a `Dictionary`.
- `LOCALE_FOLDERS`: `src/locales` plus every `src/modules/*/locales` folder, found with `globSync`.
- `pairOf(folder)`: returns the sorted leaf-path lists for the folder's English (`en.json`) and Italian (`it.json`) locale files. It returns an empty list if either file is missing, so a single-language folder is skipped.
- `describe('locale parity')`:
  - Asserts that at least 2 folders were compared (the app plus one module).
  - Runs an `it.each` per folder asserting that `onlyEn` and `onlyIt` are both empty.
- `describe('keys the code reads')`:
  - `known`: every leaf path from every English locale file in the locale folders.
  - `literalKeys`: a deduplicated list of keys found by regex in `src/**/*.vue` and `src/**/*.ts`, excluding `*.generated.ts`. The regex matches `t`, `$t`, `tm`, `te` and `rt` calls whose argument is a plain string literal, so keys built with `${` are not seen.
  - Asserts that more than 50 literal keys were found.
  - Asserts that every literal key is in `known`, either as an exact leaf or as a prefix of one (`key.`).
  - `OWNED_BY_AN_ABSENT_MODULE`: an allowlist, currently only `navigation.label-signup`, exempted from the declared-in-English check.

## Relationships
- Imports `leafPathsOf` and the `Dictionary` type from `scripts/audit/unused-locale-keys/scan.ts`. It uses them to flatten a dictionary into leaf key paths, so this test and the unused-key audit share one definition of "leaf key".

## Notes
- The check only looks at literal keys. Dynamically built keys are not verified.
- The Italian side is only compared for parity with English. Key usage is checked against English only.
- A key read behind a module guard (for example `hasSignUp`) needs an entry in `OWNED_BY_AN_ABSENT_MODULE`. Otherwise it fails on tiers that don't have that module.
- Paths are repo-relative, so the test assumes it runs from the repo root.
