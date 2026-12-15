---
source: tests/cross-cutting/copy-style.spec.ts
source_sha256: 47e9b9d94f74e0cd359610f4ed08de4788fe90131cd02e5a3c67f41e90d343c4
context_sha256: 23a70a1d57c8a6a073a91f3215535228d485f4162dfdc189c7b076c82ec7d7ca
generated_at: 2026-12-14T13:35:15.896566+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/copy-style.spec.ts

## Purpose
A Vitest spec that enforces the house style of interface copy across every locale JSON file (`src/locales/{en,it}.json` and each `src/modules/*/locales/{en,it}.json`). It checks how ellipses, quotes and loading labels are written, and which words the copy avoids. Existing violations are recorded in reasoned "known hits" lists. A new violation fails the test. So does a listed entry that no longer hits, which forces fixed strings off the lists. The style itself is documented in `docs/understand/content-style.md`.

## Key elements
- **Rules (`Rule` type):** `three-dots`, `typographic-mark`, `loading-label`, `placeholder`, `banned-term`.
  - `three-dots`: `...` is refused in favor of `…`.
  - `typographic-mark`: `’ ‘ “ ” « »` are refused. Straight `'` and `"` are the style.
  - `loading-label`: a loading key must end with `…`. If the text has a `{arg}`, it must contain `…` instead.
  - `placeholder`: a placeholder key must contain `…`.
  - `banned-term`: whole-word, case-insensitive match against the terms for the file's locale.
- **`Violation`:** an object with the rule, file, key, text and, for banned terms, the term.
- **`flatten`:** walks a locale tree into `[dottedKey, string]` pairs. Array items use `a.b[0]` keys.
- **`lastSegment`, `isLoadingKey`, `isPlaceholderKey`, `hasArgument`:** key and text classifiers.
  - Loading keys are `loading`, `loading-state`, `…-loading` and `…-progress`.
  - Placeholder keys are `placeholder` and `…-placeholder`.
- **`violationsIn(file, tree)`:** returns every violation in one locale file. It takes the locale from the file's basename (`en`/`it`) to look up banned terms in `COPY_TERMS`.
- **`localeFiles()`:** lists the root and per-module locale files that exist on disk.
- **`real`:** the violations found in the actual files.
- **`idOf`:** builds the id `<rule> <file> <key> [term]`.
- **`KNOWN`:** per rule, a `why` plus the `[file, key, term?]` hits that exist today. The `placeholder` list is empty.
- **`knownIds`:** `KNOWN` flattened to ids. It skips `src/modules/*` entries whose module folder is absent (the core tier build).
- **`rulesOf(tree, file)`:** a helper that returns the rules a planted string breaks.
- **`describe('copy-style: the rules fire on a planted string')`:** unit cases for each rule, including `it.each` over the six typographic marks. The visible content cuts off partway through the placeholder case, so the rest of the suite is not documented here.

## Relationships
- **`shared/rules/copy-terms.yaml`:** the shared banned-terms source named in the header, covering device-agnostic verbs and the glossary's names. The header says each module's own `copy-terms.yaml` adds to it. The spec reads the terms through the generated `COPY_TERMS` import, keyed by locale.
- **`scripts/audit/ui-guidelines/register.yaml`:** a graph neighbor. The header cites WIG rule numbers (WIG:64, 67, 47), but the visible code does not read the register directly.
- **`tests/cross-cutting/module-map.spec.ts`:** a sibling cross-cutting spec. The visible code shows no direct interaction.

## Notes
- The `three-dots` and `loading-label` lists overlap on purpose: the six loading labels that use `...` are fixed together.
- `kpi-status-loading` and `line-progress` stay on the `loading-label` list because they are not messages about work in flight.
- Banned-term hits (`click`, `log in`, `basket`) are all in English locale files (`en` under `src/modules/*/locales/`).
- Tests run from the repo root, since the file uses `process.cwd()`.
