---
source: scripts/eslint/design-config.ts
source_sha256: 0e725e4caf8974dcd3781e4d1adf71ca59377f7ab689664eec5119c9dce8dd69
context_sha256: 946c9db15a82d7921cad86c69f52515a118d526d182f818bdd2626a2d7c0b8a9
generated_at: 2026-12-14T09:40:34.419424+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/design-config.ts

## Purpose

Builds the Tailwind half of the design lint as ESLint flat-config blocks for `eslint.config.ts`, using `eslint-plugin-better-tailwindcss`. It reads the Tailwind `@theme` in `src/styles/main.css` live, so a newly added token is immediately a valid class and the canonicaliser can rewrite an equal arbitrary value into it. Severities and the root font size come from `scripts/design-policy.ts`. Stylistic rules (class order, line wrapping, variable syntax) are deliberately left off.

## Key elements

- `designLintConfig()` (exported): returns the array of flat-config blocks.
  - **Main block**: applies to `src/**/*.{ts,vue}`, excluding `src/**/tests/**` and `src/**/*.spec.ts`. It registers the plugin and sets `entryPoint`, `rootFontSize` and `detectComponentClasses: true`. Its `selectors` are the plugin defaults plus the two custom selectors below.
  - **Rules enabled** (severities from `DESIGN_POLICY.severity`): `enforce-canonical-classes`, `no-conflicting-classes`, `no-deprecated-classes`, `no-duplicate-classes`, `no-restricted-classes` and `no-unknown-classes`.
  - **Per-file blocks**: one for each SFC that has scoped stylesheet classes. Each overrides `no-unknown-classes` with the global ignore list plus that file's scoped classes.
- `restrictedClasses` (local): `DESIGN_POLICY.restrictedClasses` plus every `ambiguousUtilities` entry marked `restrict`. For those entries, the leading `^` of the pattern is rewritten to `(?:^|:)` so a variant prefix such as `md:` still matches.
- `unknownClassesRule(ignore)` (local): builds the `[severity, { ignore }]` rule entry.
- `globalIgnore` (local): `ignorePatterns(stylesheets.global)` plus `DESIGN_POLICY.vuetifyOwnedClasses`.
- `CLASS_MAP_SELECTOR`: makes the plugin lint every string, and every object value, in a variable whose name matches `.*CLASSES`. This covers hoisted `NAME_CLASSES = {…} as const` maps, which the plugin cannot otherwise see inside `computed(() => ({…})[key])`.
- `CLASS_PROP_SELECTOR`: makes the plugin lint string values of attributes named `*-class` or `*Class`, such as `rounded-class` or `roundedClass`. The plugin reads only `class` by default.
- `REPO_ROOT`: `process.cwd()`.

## Relationships

- `eslint.config.ts` consumes `designLintConfig()` and spreads its blocks into the main flat config.
- `scripts/design-policy.ts` supplies `DESIGN_POLICY` (severities, `tailwindEntryPoint`, `rootFontSize`, `vuetifyOwnedClasses`, `restrictedClasses`, `ambiguousUtilities`) and the `DesignSeverity` type.
- `scripts/eslint/stylesheet-classes.ts` supplies `readStylesheetClasses(REPO_ROOT)`, which returns `global` classes and `scopedByFile`, and `ignorePatterns`, which turns class sets into ignore patterns.
- `tests/unit/scripts/design-lint-config.spec.ts` is the spec for this config.

## Notes

- `REPO_ROOT` uses `process.cwd()` rather than a `file:` URL, because a spec under jsdom has no `file:` URL. ESLint must run from the repo root, since the plugin's `entryPoint` is relative to it.
- ESLint rule options replace rather than merge, so each scoped block repeats the full global ignore list. A scoped class is therefore known only in its own SFC.
- The stylesheet CSS is read each time `designLintConfig()` runs, so the ignore lists are never stale.
- Test files are excluded because they hold fixtures, not styling.
- Class-carrying variables and props are linted only if they follow the `*CLASSES`, `*-class` or `*Class` naming conventions.
