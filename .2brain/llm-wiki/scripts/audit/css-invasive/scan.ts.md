---
source: scripts/audit/css-invasive/scan.ts
source_sha256: c24bbc11e313e996976b5810b9d49d0cbeef55960713f64b0317161364e0ce3d
context_sha256: 640d1bcd9e3fa9c987d8a0a1ba3513983ec5163128899ad12608510e6bd5cafd
generated_at: 2026-12-19T10:46:09.384387+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/css-invasive/scan.ts

## Purpose
The invasive-CSS scanner behind `npm run audit:css` and the css-invasiveness cross-cutting spec. It gathers every automated check into one module so they share one gate, one `css-allow` grammar and one report. Three readers feed a single list of findings:
- CSS (`main.css`, SFC `<style>` blocks, the `index.html` splash), parsed with PostCSS and postcss-selector-parser.
- SFC templates, parsed with `vue/compiler-sfc`.
- Scripts under `src/`, read with the TypeScript compiler for their string literals.

The template checks live here instead of in ESLint so that all checks use the same allowance grammar.

## Key elements
- `CHECKS`: the registry of check ids, each with a `title` and a `fix`. Examples are `vuetify-internal`, `deep`, `vuetify-variable`, `z-index`, `utility-redefinition`, `touch-size-utility`, `vuetify-root-override`, `unit-disallowed-list`, `vuetify-arbitrary-variant`, `native-title`, `vuetify-unknown-class`, `vuetify-dom-query`, `stale-allowance` and `bad-allowance`. Ids follow stylelint rule names where one exists.
- `CheckInfo` / `CheckId`: the shape of a registry entry, and the union of its keys.
- `CssFinding`: one reported hit with `file`, `line`, `check`, `anchor`, `snippet` and `fix`. The `anchor` is a stable handle (selector, tag + class, call) used as the ratchet's key, never a line number.
- `ALLOWANCE_GRAMMAR`: the regex for `css-allow <check> -- <reason>`.
- `parseAllowance(file, line, raw, target)`: parses a comment starting with `css-allow`. It returns an `Allowance` with `check`, `problem` and `target`. The problem is "expected …" when the grammar doesn't match, and "unknown check" when the id isn't in `CHECKS`. It returns `undefined` for other comments.
- Internal types:
  - `RawHit`: a finding plus a `target` node id (`file:line[:column]`).
  - `Allowance`.
  - `Scan`: the hits and allowances for one file.
  - `RuleContext`: the source and the set of Tailwind-generated utilities.
  - `RuleCheck`: a per-rule check function.
- `KNOBS`: `DESIGN_POLICY.cssInvasiveness`. `isAllowedZIndex` reads `localZIndexMax` from it.
- Helpers:
  - `hitOf` builds a hit with the check's default fix.
  - `squash` collapses whitespace so anchors survive reformatting.
  - Selector helpers: `isDeep` (`:deep`, `::v-deep`, `:v-deep`), `compoundsOf`, `isBareElement`, `deepReachesElement`, `classesOf` and `usesDeep` (which also catches `>>>` and `/deep/`).
  - Declaration helpers: `declarationsOf`, `declarationText`, `isAllowedZIndex` and `hasUnit`.

## Relationships
- Imports from `scripts/css-sources.ts`: `cssSources`, `documentCssSources`, `insideTheme`, `readRoot`, `ROOT`, `vueFiles` and the `CssSource` type. This is how the scanner finds the files it reads.
- Imports `DESIGN_POLICY` from `scripts/design-policy.ts` for the thresholds.
- Imports `tailwindBuilder` from `scripts/tailwind-build.ts`. It is probably what supplies the generated-utility names used by `utility-redefinition`; the visible part of the file doesn't show this.
- Its findings and check metadata are consumed by `scripts/audit/css-invasive/report.ts` and `tests/cross-cutting/css-invasiveness.spec.ts`. This is inferred from the module doc, which names the audit command and that spec. The visible code doesn't show the consumers.
- `scripts/lighthouse/evaluate.ts`, `scripts/mutation/ci/merge.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are graph neighbors. No interaction with them is visible in the shown part of the file.

## Notes
- Allowance semantics: a `css-allow <check> -- <why>` comment placed right before a node covers that node for that one check only. An allowance that covers nothing (`stale-allowance`), or that has no reason, no known check, or more than one element (`bad-allowance`), is itself a finding.
- The `fix` text on each check lists remedies in order of resort: prop, then defaults, then theme, then allowance.
- Further documentation on the theory is in `docs/understand/design-system.md`.
