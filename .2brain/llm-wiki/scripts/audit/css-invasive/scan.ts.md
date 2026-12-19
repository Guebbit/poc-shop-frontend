---
source: scripts/audit/css-invasive/scan.ts
source_sha256: c24bbc11e313e996976b5810b9d49d0cbeef55960713f64b0317161364e0ce3d
<<<<<<< HEAD
context_sha256: e44d769acb07c73f0fc514728b8c7a5fe0083af73fc8ca6979591e2d121bb97f
generated_at: 2026-12-14T09:26:45.558588+00:00
=======
context_sha256: 640d1bcd9e3fa9c987d8a0a1ba3513983ec5163128899ad12608510e6bd5cafd
generated_at: 2026-12-19T05:58:56.868608+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/css-invasive/scan.ts

## Purpose
<<<<<<< HEAD
The invasive-CSS scanner behind `npm run audit:css` and the css-invasiveness cross-cutting spec. It runs all automated checks in one module so they share one gate and one `css-allow` grammar. Three readers feed a single list of findings:
- CSS (`main.css`, SFC `<style>`, the `index.html` splash), parsed with PostCSS and postcss-selector-parser.
- SFC templates, parsed with `vue/compiler-sfc`.
- Scripts under `src/`, read with the TypeScript compiler for their string literals.

The template checks live here rather than in ESLint so that they share the same allowance grammar and report. Theory is in `docs/understand/design-system.md`.

## Key elements
- `CHECKS`: a record of every check id, each with a `title` and a `fix`. Ids follow stylelint rule names where one exists. They are:
  - `vuetify-internal`
  - `deep`
  - `vuetify-variable`
  - `z-index`
  - `utility-redefinition`
  - `touch-size-utility`
  - `vuetify-root-override`
  - `unit-disallowed-list`
  - `vuetify-arbitrary-variant`
  - `native-title`
  - `vuetify-unknown-class`
  - `vuetify-dom-query`
  - `stale-allowance`
  - `bad-allowance`
- `CheckInfo` / `CheckId`: the shape of a check entry and the union of check ids.
- `CssFinding`: one hit as the report and ratchet see it. It has `file`, 1-based `line`, `check`, a stable `anchor` and `snippet`, and a suggested `fix`. The anchor is the ratchet's key, never a line number.
- `RawHit`: a finding plus a `target` node id (`file:line[:column]`), before allowances apply.
- `Allowance`: a parsed `css-allow` comment with its file, line, text, check, `problem` and `target`.
- `Scan`: what a reader returns for one file, as `hits` plus `allowances`.
- `ALLOWANCE_GRAMMAR`: the regex for `css-allow <check> -- <reason>`.
- `parseAllowance(...)`: parses a comment starting with `css-allow`. It records a `problem` if the grammar doesn't match or the check is unknown.
- `hitOf`: builds a `RawHit` and defaults `fix` from `CHECKS`.
- `squash`: collapses whitespace so anchors survive reformatting.
- CSS selector helpers:
  - `isDeep` recognizes `:deep`, `::v-deep` and `:v-deep`.
  - `compoundsOf` splits a selector into compounds and sets the deep pseudos aside.
  - `isBareElement` and `deepReachesElement` detect `:deep()` arguments that name bare elements.
  - `classesOf` lists the class names in a selector.
  - `usesDeep` also catches the legacy `>>>` and `/deep/` combinators.
- Rule-check plumbing: `RuleContext` holds the source and the set of Tailwind-generated utilities. `RuleCheck` is the type of a check over one rule. `declarationsOf` and `declarationText` read a rule's declarations.
- `isAllowedZIndex`: accepts `var(--z-index-*)` tokens, CSS keywords, and integers from -1 up to `KNOBS.localZIndexMax`.
- `hasUnit`: is declared to test whether a value uses a given unit as a number followed by exactly that unit. Its body is not shown in the visible portion of the file.
- `KNOBS`: `DESIGN_POLICY.cssInvasiveness`, the tunable thresholds.

## Relationships
- Imports from `scripts/css-sources.ts`: `cssSources`, `documentCssSources`, `insideTheme`, `readRoot`, `ROOT`, `vueFiles` and the `CssSource` type. These tell the scanner which files and CSS to read.
- Imports `DESIGN_POLICY` from `scripts/design-policy.ts` for the `cssInvasiveness` knobs, such as the local z-index ceiling.
- Imports `tailwindBuilder` from `scripts/tailwind-build.ts`. The `utilities` set in `RuleContext` holds the class names Tailwind generates from the app's own CSS candidates.
- `scripts/audit/css-invasive/report.ts` and `tests/cross-cutting/css-invasiveness.spec.ts` are the likely consumers of the findings. Their code is not visible here, so this is inferred from the module doc, which names `npm run audit:css` and the spec.
- `scripts/lighthouse/evaluate.ts` is a graph neighbor, but no interaction is visible in the shown portion.

## Notes
- A `css-allow <check> -- <why>` comment placed right before a node covers that node for that one check only.
- An allowance that covers nothing is reported as `stale-allowance`. One with no reason, an unknown check, or more than one element is reported as `bad-allowance`.
- Findings are keyed by `anchor` (selector, tag plus class, or call) rather than line number, so the ratchet is stable when lines move.
- The `vh` unit is flagged because the mobile address bar makes it overflow. The suggested fix is `dvh`, `svh` or `lvh`.
=======
The invasive-CSS scanner behind `npm run audit:css` and the css-invasiveness cross-cutting spec. It runs every automated check in one module so they share a single gate and a single `css-allow` grammar. Three readers feed one list of findings:

- CSS (`main.css`, SFC `<style>`, the `index.html` splash), parsed with PostCSS and postcss-selector-parser.
- SFC templates, parsed with `vue/compiler-sfc`.
- Scripts under `src/`, read with the TypeScript compiler for their string literals.

The template checks live here rather than in ESLint so they share the allowance grammar and the report.

## Key elements
- `CheckInfo` / `CHECKS`: the registry of check ids, each with a `title` and a `fix` (ordered prop → defaults → theme → allowance). Ids are `vuetify-internal`, `deep`, `vuetify-variable`, `z-index`, `utility-redefinition`, `touch-size-utility`, `vuetify-root-override`, `unit-disallowed-list`, `vuetify-arbitrary-variant`, `native-title`, `vuetify-unknown-class`, `vuetify-dom-query`, `stale-allowance` and `bad-allowance`. Ids follow stylelint rule names where one exists.
- `CheckId`: the union of check ids, derived from `CHECKS`.
- `CssFinding`: one reported hit with `file`, `line`, `check`, `anchor`, `snippet` and `fix`. The `anchor` is a stable handle (selector, tag + class, call) that the ratchet uses as its key instead of a line number.
- `ALLOWANCE_GRAMMAR`: the regex for `css-allow <check> -- <reason>`.
- `parseAllowance(file, line, raw, target)`: parses a comment starting with `css-allow`. It returns an `Allowance` that records an unknown check or a malformed comment as a `problem`. It returns `undefined` when the comment isn't a `css-allow`.
- Internal types:
  - `RawHit` is a finding plus the `target` node id (`file:line[:column]`).
  - `Allowance` is one `css-allow` comment.
  - `Scan` is the hits and allowances from one file.
  - `RuleContext` and `RuleCheck` define a rule-level check.
- Internal helpers (visible in the first part of the file):
  - `hitOf` builds a hit with the check's default fix.
  - `squash` collapses whitespace so anchors survive reformatting.
  - `isDeep`, `compoundsOf`, `isBareElement`, `deepReachesElement`, `classesOf` and `usesDeep` analyse selectors, including all spellings of Vue's deep escape (`:deep`, `::v-deep`, `:v-deep`, `>>>`, `/deep/`).
  - `declarationsOf` and `declarationText` read a rule's declarations.
  - `isAllowedZIndex` permits `var(--z-index-*)`, CSS keywords, and integers from -1 up to `KNOBS.localZIndexMax`.
  - `hasUnit` begins the unit check (a number followed by exactly that unit, so `dvh` is not `vh`).
- `KNOBS`: `DESIGN_POLICY.cssInvasiveness`, the tunable thresholds.

## Relationships
- Imports `cssSources`, `documentCssSources`, `insideTheme`, `readRoot`, `ROOT`, `vueFiles` and `CssSource` from `scripts/css-sources.ts` to enumerate and read the files it scans.
- Reads `DESIGN_POLICY` from `scripts/design-policy.ts` for its thresholds.
- Imports `tailwindBuilder` from `scripts/tailwind-build.ts`.
- Consumers include `scripts/audit/css-invasive/report.ts` and `tests/cross-cutting/css-invasiveness.spec.ts`. The graph also links `scripts/lighthouse/evaluate.ts`, `scripts/mutation/ci/merge.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts`, but the visible part of the file doesn't show how they interact with it.

## Notes
- A `css-allow <check> -- <why>` comment placed right before a node covers that node for that one check only.
- An allowance that covers nothing (`stale-allowance`) or has no known check, no reason or more than one element (`bad-allowance`) is itself a finding.
- `RuleContext.utilities` is the set of class names Tailwind generates, taken from the app's own CSS candidates.
- Docs: theory in `docs/understand/design-system.md`.
>>>>>>> core
