---
source: scripts/eslint/ui-guidelines-config.ts
source_sha256: dc7bb5d3450cb83323dd815dce3b87f132982e313bbe9e9de7e670a6a1c7abdf
context_sha256: 1c6a465e2e503437b7ca03bd1c2fa94339b596d2e4f9d1e6900e4ebb62bf7fc8
generated_at: 2026-12-14T09:42:32.043158+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/ui-guidelines-config.ts

## Purpose
Holds the UI-guideline lint rules that are plain configuration rather than custom `local/*` rules: shared rule selectors, the Vue style guide, and a ban on hand-rolled locale formatting. It exports ESLint flat-config blocks that `eslint.config.ts` composes in. Shared rule ids (`no-restricted-syntax`, `no-restricted-properties`) are never frozen in the suppressions file. A hit needs a reasoned `eslint-disable-next-line`. The register of all checks lives in `scripts/audit/ui-guidelines/register.yaml`.

## Key elements
- `bannedLayoutReads`: `no-restricted-syntax` entries that flag layout reads inside `computed()`. They cover `getComputedStyle`, `getBoundingClientRect`, and `offset*`/`client*`/`scroll*` Width, Height, Top and Left members. Exported because every `src/**` block that sets `no-restricted-syntax` needs it (the rule's options do not merge).
- `bannedGluedTranslations`: selectors for a `t()` call (matched as `callee.name` or `callee.property.name`, with an optional leading `$` in the name pattern) used inside a `+` expression or a template literal. A translator cannot reorder such a sentence. Also exported for reuse by `src/**` blocks and by the template ban below.
- `LOCALE_FORMATTING` (private): the list of banned `Intl.*` constructors (`DateTimeFormat`, `NumberFormat`, etc.) and methods (`toLocaleString`, `toFixed`, `toPrecision`, etc.).
- `LOCALE_FORMAT_MESSAGE` and `LOCALE_FORMAT_DOORS` (private): the shared error text, and the files allowed to format (`formatters.ts`, `money.ts`, `src/i18n/**`).
- `bannedLocaleProperties` and `bannedLocaleSyntax` (private): the same ban built for scripts (`no-restricted-properties`) and for templates (`vue/no-restricted-syntax`). The template version also matches computed access such as `x['toFixed']`.
- `uiGuidelinesConfig(localPlugin)`: returns the `Linter.Config[]` with three blocks.
  1. `src/**/*.vue`, excluding `src/**/tests/**`:
     - Registers the `local` plugin and enables `local/field-autofill`, `local/no-number-input`, `local/submit-button`, `local/navigation-is-a-link` and `local/img-dimensions`.
     - Adds `vue/no-restricted-v-on`, which blocks `@paste.prevent`.
     - Adds `vue/no-restricted-html-elements`, which blocks native `<select>`.
     - Turns on a set of non-layout Vue style-guide rules (priority B and C).
  2. `src/**/*.{ts,mts,tsx,vue}`, excluding `__tests__`, `tests` and `*.spec.ts`: applies the locale-format ban, plus the glued-translation ban in templates.
  3. The doors: turns both restricted rules off for `LOCALE_FORMAT_DOORS`.

## Relationships
- `eslint.config.ts` calls `uiGuidelinesConfig` and passes in its single `local` plugin object. Flat config refuses two different objects under one plugin key. It also uses `bannedLayoutReads` and `bannedGluedTranslations` in its own `src/**` blocks that set `no-restricted-syntax`.
- `tests/unit/scripts/design-lint-config.spec.ts` is the unit test tied to this config. Its exact assertions are not visible here.

## Notes
- The blocks that turn the locale ban on and off, and the `bannedLayoutReads` and `bannedGluedTranslations` arrays, depend on `no-restricted-syntax` not merging across blocks. Any other `src/**` block that sets that rule must include the shared arrays itself.
- Today's hits of the `local/*` rules are frozen in a suppressions file. The shared rule ids and the Vue style-guide set are not.
- Scripts and templates use different rule ids for the same ban (`no-restricted-properties` vs `vue/no-restricted-syntax`). Scripts only get the property form, so the glued-translation ban is applied here only through the template rule.
- Tests are excluded from the locale ban because they compute expected values with the very call under test.
- A machine-format use (a chart source, an input value) is meant to take `eslint-disable-next-line <rule> -- <why>`.
