---
source: scripts/eslint/design-config.ts
source_sha256: 0e725e4caf8974dcd3781e4d1adf71ca59377f7ab689664eec5119c9dce8dd69
context_sha256: 0537fcf77bd6f80e50d9f7629b2ac5a5c3973bd21c84bfa0f3cb7596f558fcf2
generated_at: 2026-12-19T10:53:01.720874+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/design-config.ts

## Purpose
Builds the Tailwind half of the repo's design lint as ESLint flat-config blocks, consumed by `eslint.config.ts`. It reads the Tailwind `@theme` live from `src/styles/main.css` (via the plugin's `entryPoint`), so a newly added token is immediately a valid class and the canonicaliser can rewrite an equal arbitrary value into it. Severities and the root font size come from `scripts/design-policy.ts`. Stylistic rules (class order, line wrapping, variable syntax) are deliberately left off because they are formatting rather than design.

## Key elements
- `designLintConfig()` (exported): returns an array of flat-config blocks.
  - The first block covers `src/**/*.{ts,vue}` and excludes `src/**/tests/**` and `src/**/*.spec.ts`. It registers `eslint-plugin-better-tailwindcss` and sets these plugin settings:
    - `entryPoint`
    - `rootFontSize`
    - `detectComponentClasses: true`
    - `selectors`
  - That block enables six rules, with severities from `DESIGN_POLICY.severity`:
    - `enforce-canonical-classes`
    - `no-conflicting-classes`
    - `no-deprecated-classes`
    - `no-duplicate-classes`
    - `no-restricted-classes`
    - `no-unknown-classes`
  - Further blocks, one per SFC with scoped CSS, override `no-unknown-classes` for that file only.
- `CLASS_MAP_SELECTOR`: an extra plugin selector. It matches variables whose name matches `.*CLASSES`, reading their strings and object values. This lets hoisted `NAME_CLASSES = {…} as const` maps be linted, since the plugin cannot see strings inside `computed(() => ({…})[key])`.
- `CLASS_PROP_SELECTOR`: an extra plugin selector. It matches attributes named `.*(?:-class|Class)` (e.g. `rounded-class`, `roundedClass`), so classes passed through props are linted.
- `restrictedClasses` (local to `designLintConfig`): the policy's `restrictedClasses`, plus each `ambiguousUtilities` entry flagged `restrict`. For those entries, the leading `^` in the pattern is rewritten to `(?:^|:)` so a variant prefix such as `md:` still matches.
- `unknownClassesRule(ignore)` (local to `designLintConfig`): builds the `[severity, { ignore }]` rule entry.
- `REPO_ROOT`: `process.cwd()`. The file explains that ESLint runs from the repo root and that a spec under jsdom has no `file:` URL to derive it from.

## Relationships
- `eslint.config.ts` calls `designLintConfig()` and includes the returned blocks in the overall ESLint config.
- `scripts/design-policy.ts` supplies `DESIGN_POLICY` and the `DesignSeverity` type. The fields used are `severity.*`, `tailwindEntryPoint`, `rootFontSize`, `vuetifyOwnedClasses`, `restrictedClasses` and `ambiguousUtilities`.
- `scripts/eslint/stylesheet-classes.ts` provides `readStylesheetClasses(REPO_ROOT)`, which returns the `global` classes and a `scopedByFile` map, and `ignorePatterns()`, which turns class sets into ignore patterns. These feed the `no-unknown-classes` ignore lists.
- `tests/unit/scripts/design-lint-config.spec.ts` is the spec for this config. `tests/unit/scripts/mutation/ci/waves.spec.ts` is also related through the graph. Neither file's contents are shown, so no further interaction is described.

## Notes
- The global ignore list is the stylesheet's global classes plus `DESIGN_POLICY.vuetifyOwnedClasses`. It is re-read from the CSS on every call.
- Rule options replace rather than merge. Each scoped-CSS block therefore repeats the full global ignore list and appends its own scoped patterns.
- A scoped class is ignored only in its own SFC's block, because its CSS applies nowhere else.
- Test files are excluded because they hold fixtures, not styling.
- `no-restricted-classes` uses first-match-wins, so the policy's own list takes precedence over the derived ambiguous-utility entries.
