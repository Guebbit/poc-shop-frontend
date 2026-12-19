---
source: tests/unit/scripts/design-lint-config.spec.ts
generated_at: 2026-12-19T12:27:38.603978+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/design-lint-config.spec.ts

## Purpose
Vitest spec that runs the project's design-lint ESLint configuration for real against small `.vue` snippets. It checks that the Tailwind plugin can locate `src/styles/main.css`, read its `@theme`, and see class maps hoisted into `*_CLASSES` consts. If the stylesheet path breaks, every theme class becomes "unknown" or "non-canonical", so these tests fail instead of the lint going silent. It also covers the UI-guideline rule blocks.

## Key elements
- **`eslint`**: an `ESLint` instance (flat config, no config file) built from `pluginVue.configs['flat/base']`, `reportUnusedDisableDirectives: 'error'`, `vue/comment-directive` with unused-disable reporting, and `designLintConfig()`.
- **`guidelines`**: an `ESLint` instance built from `flat/base`, `uiGuidelinesConfig({ rules: localRules as never })`, and a `src/**/*.vue` block applying `no-restricted-syntax` with `bannedLayoutReads`.
- **`ruleIdsOf(template, script?)`**: wraps the snippet in `<template>` and optional `<script>`, lints it as a `.vue` file under `src/` with `eslint`, and returns the reported rule ids.
- **`guidelineIdsOf(template, script?, filePath?)`**: the same for `guidelines`, with a configurable file path.
- **`mismatches(snippets, idsOf, expected)`**: returns the snippets whose rule ids differ from `expected`. An empty list means all matched, which gives readable failure output.
- **`describe('design lint, Tailwind class rules')`** covers:
  - Accepting theme and scale classes.
  - Canonical-class, duplicate and conflicting-class reports.
  - Class strings inside hoisted `*_CLASSES` maps.
  - Failing on unused template disables.
  - `no-unknown-classes` for undefined classes such as `text-red-500`, `shadow-lg` (the shadow scale is wiped, so `elevation-*` is used instead), `position-fixed`, `rounded-3xl` and bare `rounded`. The app's own `surface-glow` and Vuetify's `elevation-4` pass, as do `rounded-md`, `rounded-xl` and `rounded-2xl`.
  - Class strings carried by component props (`rounded-class` on `LazyImage`).
  - A list of improvised classes that `no-restricted-classes` must refuse (arbitrary values, raw colors, `z-999`, `hover:underline`, `h-screen`, `transition-all`, `outline-none` and others).
  - Tokens and scale steps that must pass (`z-toast`, `w-toast`, `grid-cols-tiles`, `w-1/2`).
  - A reasoned `eslint-disable-next-line` that permits a one-off arbitrary value.
- **`describe('UI guidelines, configured rules')`** covers:
  - `vue/no-restricted-v-on` for `@paste.prevent`.
  - `vue/no-restricted-html-elements` for a native `<select>`, while `v-select` passes.
  - `no-restricted-syntax` for layout reads inside `computed()` (`getBoundingClientRect`, `offsetHeight`, `getComputedStyle`), but not outside it.
  - `no-restricted-properties` in scripts and `vue/no-restricted-syntax` in templates and bound attributes for hand-rolled locale formatting (`toFixed`, `toLocaleString`, `Intl.NumberFormat` and similar).
  - Non-formatting `Intl` classes (`Collator`, `PluralRules`, `Segmenter`, `Locale`) pass.
  - Three exempt "door" files pass: `src/infrastructure/utils/formatters.ts`, `src/infrastructure/utils/money.ts` and a `format.ts` under `src/i18n/`.
  - A fixture under a module's `tests/` folder (`src/modules/stats/tests/`) is left alone.
  - A further test about the Vue style guide (priority B) is cut off in the visible content.

## Relationships
- **`scripts/eslint/design-config.ts`**: provides `designLintConfig()`, the Tailwind/design rule blocks under test through `eslint`.
- **`scripts/eslint/ui-guidelines-config.ts`**: provides `uiGuidelinesConfig` and `bannedLayoutReads`, the UI-guideline blocks under test through `guidelines`.
- **`scripts/eslint/index.ts`**: its default export (`localRules`) is passed to `uiGuidelinesConfig` as the local rules plugin.

## Notes
- Snippets are linted as virtual `.vue` files under `src/` (the default path is a snippet file in `src/`), because the config's `files` globs depend on the path.
- `localRules as never` is a type cast: typescript-eslint's rule type differs from ESLint's own, as in the RuleTester specs.
- Several tests loop over class names and collect the failures into an array, so a failure lists exactly which names were wrong.
- The `better-tailwindcss/*` rule ids asserted include `enforce-canonical-classes`, `no-restricted-classes`, `no-duplicate-classes`, `no-conflicting-classes` and `no-unknown-classes`. The `max-w-[1280px]` test expects exactly the canonical and restricted reports, in that order.
