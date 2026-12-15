---
source: tests/cross-cutting/css-invasiveness.spec.ts
source_sha256: 89fbdde762b8aa01844bf3e87d55197775fd058f652b016fd64246b238a5e9d0
context_sha256: fc19853529b43a98b9d91ec19cfd7ce706c9402d4cc28ce43a31a6cf97eb2437
generated_at: 2026-12-14T13:35:51.769669+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/css-invasiveness.spec.ts

## Purpose
A Vitest gate that keeps "invasive CSS" out of the app. That covers CSS reaching into Vuetify internals, raw z-indexes, redefined utilities, native `title` tooltips and scripts that query Vuetify's DOM. The checks live in `scripts/audit/css-invasive/scan.ts`, and `npm run audit:css` prints the same hits for a human. The app must have zero hits. A new hit fails the test unless it is excused with `css-allow <check> -- <why>`.

## Key elements
- `CHECK_IDS`: every key of `CHECKS`. It drives the per-check `it.each`.
- `sample(css)`: builds a synthetic scoped SFC `CssSource` (with a placeholder file name) for sample cases.
- `cssChecks`, `templateChecks`, `scripts`, `sfcChecks`: helpers that run the matching scanner (`scanCss`, `scanTemplate`, `scanScript`) on a snippet. Each applies `applyAllowances` and returns the check ids that fired.
- **"invasive CSS, as a gate"**: runs `scanApp()` once in `beforeAll`. It then asserts the scan is not vacuous: at least 3 CSS sources, more than 100 Vue files and at least 1 document CSS source. It also asserts each check id has no findings. The failure message points to `npm run audit:css` and the `css-allow` escape.
- **"each CSS check fires on a sample"**: positive samples for `vuetify-internal`, `deep`, `vuetify-unknown-class`, `vuetify-variable`, `z-index`, `utility-redefinition` and `unit-disallowed-list`. Clean CSS (`z-index: 1`, `var(--z-index-toast)`, `100dvh`) produces no findings.
- **"each template and script check fires on a sample"**: covers `vuetify-arbitrary-variant`, `touch-size-utility`, `vuetify-variable` (in a class attribute), `native-title`, `vuetify-root-override`, `vuetify-dom-query` and `vuetify-unknown-class` in scripts. It also has negative cases:
  - A `v-card` `title` prop, `w-full` and `bg-gradient` pass.
  - `.v-field` is a known Vuetify class, so it is not flagged as unknown.
  - Comments are not flagged as DOM queries.
  - A scoped rule that only sets a custom property is not a root override.
- **"the css-allow grammar"**:
  - An allowance covers the next rule, element or line, and only for the named check.
  - An allowance with no reason, an unknown check, or two Vuetify parts yields `bad-allowance`.
  - An allowance with nothing to cover yields `stale-allowance`.

## Relationships
- `scripts/audit/css-invasive/scan.ts`: provides `CHECKS`, `scanApp`, `scanCss`, `scanTemplate`, `scanScript`, `templateContext`, `applyAllowances` and the `CheckId`/`CssFinding` types. All checking logic lives there, and this file only asserts on it.
- `scripts/css-sources.ts`: provides `cssSources`, `documentCssSources`, `vueFiles` and the `CssSource` type. They are used for the non-vacuity assertions and to shape the synthetic sample.

## Notes
- The sample cases exist so a check that silently stops matching fails here, instead of passing the ratchet by finding nothing.
- Allowance comment syntax depends on the context: `/* */` in CSS, `<!-- -->` in templates and `//` in scripts.
