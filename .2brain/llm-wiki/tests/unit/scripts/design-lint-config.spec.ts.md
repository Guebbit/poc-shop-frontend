---
source: tests/unit/scripts/design-lint-config.spec.ts
generated_at: 2026-12-14T14:58:17.565538+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/design-lint-config.spec.ts

## Purpose
Vitest spec that runs the project's design lint for real, using actual `ESLint` instances on small `.vue` snippets. It guards the Tailwind class rules (the plugin must locate `src/styles/main.css`, read its `@theme`, and see class maps hoisted to `*_CLASSES` consts) and the configured UI-guideline rules. If the stylesheet path breaks, theme classes turn "unknown" or "non-canonical" and these tests fail, instead of the lint silently going quiet.

## Key elements
- `eslint`: an `ESLint` built from `pluginVue.configs['flat/base']`, `reportUnusedDisableDirectives: 'error'`, `vue/comment-directive` with unused-disable reporting, and `designLintConfig()`.
- `guidelines`: an `ESLint` built from `flat/base`, `uiGuidelinesConfig({ rules: localRules as never })`, and a `src/**/*.vue` block setting `no-restricted-syntax` to `bannedLayoutReads`.
- `ruleIdsOf(template, script?)`: wraps a snippet in `<template>`/`<script>`, lints it as a virtual `.vue` file under `src/` with `eslint`, and returns the reported rule ids.
- `guidelineIdsOf(template, script?, filePath?)`: same, but uses `guidelines` and allows a custom file path.
- `mismatches(snippets, idsOf, expected)`: returns the snippets whose rule ids differ from `expected`. An empty list means all matched.
- `describe('design lint, Tailwind class rules')` covers:
  - Valid theme and scale classes pass.
  - Canonical-spelling suggestions, for example `h-12 w-12` and `max-w-[1280px]`.
  - Duplicate and conflicting classes.
  - Strings inside a hoisted `*_CLASSES` map.
  - Unused template disables fail.
  - `no-unknown-classes` for `text-red-500`, `position-fixed`, `shadow-lg` and `rounded-3xl`. The app's own classes and Vuetify's `elevation-*` pass.
  - Radius names (`rounded-md`, `rounded-xl`, `rounded-2xl`) pass, and bare `rounded` is refused.
  - Classes on component props such as `rounded-class`.
  - A list of refused classes that must hit `no-restricted-classes`, such as `w-[13px]`, `bg-white`, `h-screen` and `transition-all`.
  - Allowed tokens and refinements such as `z-toast`, `w-1/2` and `underline hover:text-primary`.
  - A reasoned disable comment lets a one-off arbitrary value through.
- `describe('UI guidelines, configured rules')` covers:
  - `@paste.prevent` is refused by `vue/no-restricted-v-on`.
  - Native `<select>` is refused by `vue/no-restricted-html-elements`.
  - Layout reads inside `computed()` are refused by `no-restricted-syntax`.
  - Hand-rolled locale formatting (`toFixed`, `toLocaleString`, `Intl.NumberFormat` and similar) is refused in scripts by `no-restricted-properties` and in templates by `vue/no-restricted-syntax`.
  - `Intl.Collator`, `PluralRules`, `Segmenter` and `Locale` are allowed.
  - Three formatter files are exempt: `formatters.ts` and `money.ts` under `src/infrastructure/utils/`, and a `format.ts` under `src/i18n/`.
  - A fixture under a module `tests` folder is exempt.

## Relationships
- `scripts/eslint/design-config.ts`: provides `designLintConfig()`, the flat-config blocks (Tailwind class rules) under test in the `eslint` instance.
- `scripts/eslint/ui-guidelines-config.ts`: provides `uiGuidelinesConfig` and `bannedLayoutReads`, which the `guidelines` instance wires up the way the project's main ESLint config does.
- `scripts/eslint/index.ts`: its default export, the local rules, is passed to `uiGuidelinesConfig` as `rules`.

## Notes
- Snippets are linted under a `src/` path by default. The path matters because the config blocks target `src/**` files.
- `localRules as never` works around typescript-eslint's rule type not matching ESLint's own, as in the RuleTester specs.
- Several cases assert exact rule-id arrays (`toEqual([...])`). New rules that fire on these snippets will break them, and so will a changed report order.
- The "refused" and "let through" tests collect offending class names into arrays and compare to `[]`, so a failure lists every wrong class at once.
