---
source: tests/unit/scripts/eslint/no-number-input.spec.ts
source_sha256: 36a264be03a23d684e19b109b2ca64c1d1419e5064910fa39288e575468a6a4b
context_sha256: 8bec05f0fc4acdb5d0093ed0467bb48149df55aa9d5ba7b492b71e08b6be3a36
generated_at: 2026-12-14T15:03:25.097631+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/no-number-input.spec.ts

## Purpose
Vitest unit tests for the custom ESLint rule `no-number-input` (`scripts/eslint/no-number-input`). The rule reports `type="number"` in Vue templates and suggests a text field with a numeric keypad. `v-number-input` is explicitly allowed.

## Key elements
- **`RuleTester` setup**: `RuleTester.describe` and `RuleTester.it` are assigned from vitest, since vitest has no globals and RuleTester looks for its runner on those statics.
- **`tester`**: a `RuleTester` using `vue-eslint-parser`, with `@typescript-eslint/parser` for script blocks (`ecmaVersion: 'latest'`, `sourceType: 'module'`), so `.vue` templates are parsed.
- **`sfc(template)`**: helper that wraps a template string in `<template>…</template>` and returns `{ code, filename }`, where `filename` is a fixed `.vue` name so the Vue parser handles the source.
- **`tester.run('no-number-input', noNumberInput as never, …)`**: the test cases.
  - **Valid**:
    - `type="text"` with `inputmode="numeric"`
    - `<input type="email">`
    - a dynamic `:type="kind"`
    - `<v-number-input />`
    - `<div type="number" />`, a non-input element
  - **Invalid** (each reports `numberInput` with a `useNumericText` suggestion):
    - `<input type="number" />` becomes `type="text" inputmode="numeric"`.
    - `<v-text-field label="x" type="number" inputmode="decimal" />` becomes `type="text"`, and the existing `inputmode="decimal"` is kept without a duplicate.

## Relationships
- Imports `noNumberInput` from `scripts/eslint/no-number-input.ts`, the rule under test. It is cast `as never` to satisfy RuleTester's typing.

## Notes
- Message IDs asserted are `numberInput` (the report) and `useNumericText` (the suggestion fix).
- The comment on the `v-number-input` case says Vuetify renders it as a text field with `inputmode="decimal"`, not `type="number"`.
