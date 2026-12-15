---
source: tests/unit/scripts/eslint/theme-token.spec.ts
source_sha256: eedfd3c96de156b46fb4bb531ad18268a415e1f171f5b26b5d7f069e39f8392d
context_sha256: ad1ab37016d499396246985691f4405e7f1cd8b9710914ce79fc29893fe9bf1c
generated_at: 2026-12-14T15:04:10.447855+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/theme-token.spec.ts

## Purpose
Unit tests for the `themeToken` ESLint rule in `scripts/eslint/theme-token.ts`, which reports colours that are not named theme colours. The tests use ESLint's `RuleTester` with two parsers: the TypeScript parser for `.ts` sources, and `vue-eslint-parser` for `.vue` files, since that parser is what exposes the template to the rule.

## Key elements
- **`RuleTester.describe` / `RuleTester.it`**: assigned from vitest's `describe`/`it`, because `RuleTester` looks for a test runner on these statics and vitest has no globals.
- **`scriptTester`**: a `RuleTester` using `@typescript-eslint/parser` (ES latest, module source).
- **`templateTester`**: a `RuleTester` using `vue-eslint-parser`, with `@typescript-eslint/parser` as the inner script parser.
- **`theme-token (script)` suite**:
  - Valid: theme names (`primary`, `transparent`); `rgb(var(--v-theme-…))` with known theme variables, including `-darken-1`, `on-surface-variant` and an alpha suffix; template literals with an interpolated variable name; `#main-content` (a hash link, not a hex colour); and prose such as `'the red button'`.
  - Invalid, `colorLiteral`: hex (`#ff9800`, `#fff`), `rgb(255 0 0)`, `hsl(...)`, a CSS named colour (`rebeccapurple`), and a colour inside a template literal.
  - Invalid, `unknownThemeVariable`: `rgb(var(--v-theme-brand))`.
- **`theme-token (template)` suite** (every case sets a `.vue` filename so the Vue parser is used):
  - Valid: `color="primary"`; ternary bindings with known names; a function-call binding; a call argument such as `pick('anything')` (text, not the colour); a `color` prop on a non-Vuetify component (`<my-swatch color="brand">`); `primary-darken-1`; `on-primary`.
  - Invalid, `colorLiteral`: `color="grey"`, an inline `style="color: #ff9800"`, `bg-color="#fafafa"`, and a hex literal in `<script setup>`.
  - Invalid, `unknownThemeColor`: `color="brand"` on `v-btn`, and the `'default'` branch of a ternary binding.
  - Invalid, `unknownThemeVariable`: `rgb(var(--v-theme-brand))` inside a bound `:style` object.

## Relationships
- Imports `themeToken` from `scripts/eslint/theme-token.ts` and passes it to both `run()` calls, cast `as never`. The tests only assert the message IDs `colorLiteral`, `unknownThemeColor` and `unknownThemeVariable`.

## Notes
- The `as never` cast bypasses the type mismatch between the rule's type and `RuleTester.run`'s parameter.
- The rule treats a `color` prop differently by component: on Vuetify components (`v-*`) it is checked against theme colours, while on others like `my-swatch` it is ignored.
- Only string-literal parts of a bound expression are checked; a call's arguments are ignored.
