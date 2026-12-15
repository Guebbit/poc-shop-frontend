---
source: scripts/audit/unused-locale-keys/scan.ts
source_sha256: 66400fc069e7b0bddea1bd4cd1a90d04fa336fbadf6118131cebd54d60c5cba6
context_sha256: c87b6f7c85e7cbdffba9d2967bc4797160c7fac869f602b81ebe258144306333
generated_at: 2026-12-14T09:29:34.531336+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/unused-locale-keys/scan.ts

## Purpose
Report-only audit that finds locale keys nothing in the app reads. Locale JSON files have no compiler, so dead or misplaced keys (leftovers from refactors, or never wired to a component) can only be found by reading the source. The module returns the findings, and `report.ts` prints them. Nothing is blocked by it, so it is deliberately permissive.

## Key elements
- `Dictionary` — type for a parsed locale file: nested objects whose leaves are strings or arrays.
- `leafPathsOf(dictionary, prefix?)` — returns every dot-joined leaf path. An array counts as a single leaf, because `tm()`/`rt()` read it whole.
- `dynamicPrefixesOf(sourceText)` — extracts key prefixes the source builds dynamically. It matches template literals up to `${` (`` `generic.${code}` ``) and quoted strings that end in `.` or `-`.
- `unusedPaths(dictionary, haystack, prefixes)` — returns the leaves whose path is not a substring of `haystack` and does not start with any dynamic prefix.
- `readDictionary(file)` — private helper that parses one JSON file.
- `scanLocaleKeys()` — entry point. It runs against the current working directory and returns `{ unused, files }`. `unused` holds `file: dot.path` lines, and `files` is the number of locale files read.

## How scanning works
- Source text comes from joining `src/**/*.vue` and `src/**/*.ts`.
- Locale files come from `src/locales/*.json` and `src/modules/*/locales/*.json`.
- The haystack is the source text plus every dictionary stringified. A key referenced only by another entry's linked message (`@:a.b.c`) therefore counts as used.

## Relationships
- `report.ts` consumes `scanLocaleKeys` and prints the result, per the module header.
- `tests/unit/scripts/audit/unused-locale-keys.spec.ts` is the unit test for this audit.
- No other listed neighbor is visibly referenced from this file's content.

## Notes
- Matching is a literal substring check, so it is permissive. A key whose path appears anywhere in the source or in any dictionary counts as used, even in an unrelated context. A key under any dynamic prefix is exempt.
- The quoted-string prefix pattern (`["']([a-z][\w.-]*[.-])["']`) matches any lowercase string ending in `.` or `-`. It can therefore exempt more keys than real dynamic lookups would.
- The haystack includes the key's own dictionary, so a key can match itself only if its full dot-path appears as text. A plain nested key's JSON text holds only its segments, not the joined path.
- The scan reads files relative to the working directory, so it must run from the repo root.
