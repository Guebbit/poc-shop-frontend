---
source: scripts/eslint/design-config.ts
source_sha256: 0e725e4caf8974dcd3781e4d1adf71ca59377f7ab689664eec5119c9dce8dd69
<<<<<<< HEAD
context_sha256: 946c9db15a82d7921cad86c69f52515a118d526d182f818bdd2626a2d7c0b8a9
generated_at: 2026-12-14T09:40:34.419424+00:00
=======
context_sha256: 0537fcf77bd6f80e50d9f7629b2ac5a5c3973bd21c84bfa0f3cb7596f558fcf2
generated_at: 2026-12-19T06:03:09.076321+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/design-config.ts

## Purpose
<<<<<<< HEAD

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
=======
Builds the Tailwind half of the project's design lint as ESLint flat-config blocks for `eslint.config.ts`. It configures `eslint-plugin-better-tailwindcss` to read the live Tailwind `@theme` in `src/styles/main.css`. A token added there is therefore a valid class immediately, and arbitrary values that equal a token get rewritten to it. Severities and the root font size come from `scripts/design-policy.ts`.

## Key elements
- `designLintConfig()` is the only export. It returns an array of flat-config blocks:
  - A main block for `src/**/*.{ts,vue}`, excluding `src/**/tests/**` and `src/**/*.spec.ts`. It registers the plugin and sets `entryPoint`, `rootFontSize`, `detectComponentClasses: true` and the custom selectors. It enables six rules: `enforce-canonical-classes`, `no-conflicting-classes`, `no-deprecated-classes`, `no-duplicate-classes`, `no-restricted-classes` and `no-unknown-classes`.
  - One extra block per SFC that has scoped stylesheet classes. It overrides `no-unknown-classes` for that file only.
- `CLASS_MAP_SELECTOR` makes the plugin read strings and object values in any variable whose name matches `.*CLASSES`. This covers class maps hoisted to a top-level `const NAME_CLASSES = {…} as const`.
- `CLASS_PROP_SELECTOR` makes the plugin read string values of attributes named like `*-class` or `*Class`, for example `rounded-class` or `roundedClass`.
- `restrictedClasses` is the policy's `restrictedClasses` plus every `ambiguousUtilities` entry marked `restrict`. For those entries the leading `^` of the pattern is rewritten to `(?:^|:)`, so a variant prefix such as `md:` still matches.
- `globalIgnore` is the ignore list for `no-unknown-classes`. It combines `ignorePatterns(stylesheets.global)` with `DESIGN_POLICY.vuetifyOwnedClasses`.
- `unknownClassesRule` is a local helper that builds the `[severity, { ignore }]` rule entry.
- `REPO_ROOT` is `process.cwd()`.

## Relationships
- `eslint.config.ts` consumes `designLintConfig()` as part of its flat config.
- `scripts/design-policy.ts` supplies `DESIGN_POLICY` (severities, `tailwindEntryPoint`, `rootFontSize`, `restrictedClasses`, `ambiguousUtilities`, `vuetifyOwnedClasses`) and the `DesignSeverity` type.
- `scripts/eslint/stylesheet-classes.ts` supplies `readStylesheetClasses(REPO_ROOT)`, which returns `global` classes and a `scopedByFile` map, plus `ignorePatterns` for turning class sets into ignore patterns.
- The `tests/unit/scripts/design-lint-config.spec.ts` spec exercises this config. `tests/unit/scripts/mutation/ci/waves.spec.ts` is also linked in the graph. The file itself does not show how either one uses it.

## Notes
- Stylistic rules are deliberately left off (class order, line wrapping, variable syntax). They are formatting, not design, and enabling them would reflow the whole tree for no design signal.
- ESLint rule options replace rather than merge. Each scoped block therefore repeats `globalIgnore` and adds its scoped patterns.
- A scoped class is ignored only in its own SFC's block, because its CSS reaches no other file.
- The stylesheet classes are read from the CSS on every call, so the result reflects the current CSS.
- `REPO_ROOT` uses `process.cwd()` because ESLint runs from the repo root, the plugin's `entryPoint` is relative to it, and a spec under jsdom has no `file:` URL to derive the root from.
- Test files are excluded because they hold fixtures, not styling.
>>>>>>> core
