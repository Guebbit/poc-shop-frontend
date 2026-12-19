---
source: scripts/audit/unused-locale-keys/scan.ts
source_sha256: 66400fc069e7b0bddea1bd4cd1a90d04fa336fbadf6118131cebd54d60c5cba6
context_sha256: c969826fa309140637f591daab279bf55cb0be1fe5aea84e187580b3cd4ebb43
generated_at: 2026-12-19T10:47:54.258357+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/unused-locale-keys/scan.ts

## Purpose
Report-only audit that finds locale keys nothing in the app reads. Dead keys can be leftovers from a refactor, or misplaced keys never wired to a component. Locale JSON has no compiler, so the scan reads the source text. `report.ts` prints the result, and nothing is blocked by it.

## Key elements
- `Dictionary`: the type of a parsed locale file. It is nested objects whose leaves are strings or arrays.
- `leafPathsOf(dictionary, prefix?)`: returns every dot-joined leaf path. An array counts as one leaf, because `tm()`/`rt()` read it whole.
- `dynamicPrefixesOf(sourceText)`: collects key prefixes the source builds dynamically. It matches template literals up to `${` (``generic.${code}``) and quoted strings ending in `.` or `-`.
- `unusedPaths(dictionary, haystack, prefixes)`: keeps leaves whose path does not appear literally in the haystack and does not start with any dynamic prefix.
- `readDictionary(file)`: private helper that reads and parses one JSON file.
- `scanLocaleKeys()`: the entry point. It runs against the current working directory and returns `{ unused, files }`. `unused` holds `file: dot.path` lines and `files` is the number of locale files read.

## Relationships
- `report.ts` is the consumer. It calls `scanLocaleKeys` and prints the output.
- `tests/unit/scripts/audit/unused-locale-keys.spec.ts` tests this module.
- The other listed neighbors (`scripts/lighthouse/evaluate.ts`, `src/kernel/registry.ts`, the layout and locale-parity specs, `waves.spec.ts`) have no interaction visible in this file.

## Notes
- Source text comes from `src/**/*.vue` and `src/**/*.ts`. Locale files come from `src/locales/*.json` and `src/modules/*/locales/*.json`.
- A key counts as used if its dot-path appears in the source, or in any dictionary's stringified JSON. The second case covers linked messages such as `@:a.b.c`. A key therefore also counts as used if its own path appears inside another entry's string.
- The check is substring matching (`includes`), so a path that is a substring of a longer one counts as used.
- Dynamic-prefix detection is deliberately permissive. Any quoted string ending in `.` or `-` exempts every key under that prefix. This produces false negatives, which is acceptable because the audit never blocks anything.
- It uses `globSync` from `node:fs` and reads synchronously.
