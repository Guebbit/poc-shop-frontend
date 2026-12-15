---
source: tests/unit/scripts/eslint/submit-button.spec.ts
source_sha256: 81fdc31bd107ecbc96c63899c482d6e7ab611f6f704d21f68116bf47fcc03c9e
context_sha256: 4d1bf79556afe5d58a504f5d03e9ecd84aba03c10541bbabe682b8b28a9fe01f
generated_at: 2026-12-14T15:03:48.698162+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/submit-button.spec.ts

## Purpose
Unit tests for the custom ESLint rule `submitButton`. The rule reports a button that is greyed out based on form validity (`isValid`). A button disabled while sending/loading, or while nothing changed (e.g. `!isDirty`), is allowed. The tests run the rule against `.vue` templates using ESLint's `RuleTester` under vitest.

## Key elements
- **Vitest wiring**: `RuleTester.describe` and `RuleTester.it` are assigned to vitest's `describe`/`it`, since vitest has no globals and `RuleTester` looks for its runner on these statics.
- **`tester`**: a `RuleTester` configured with `vue-eslint-parser`, delegating script parsing to `@typescript-eslint/parser` (`ecmaVersion: 'latest'`, `sourceType: 'module'`), so the template is parsed.
- **`sfc(template)`**: helper that wraps a template string in `<template>…</template>` and gives it a placeholder `.vue` filename, so it is parsed as a Vue single-file component.
- **`tester.run('submit-button', submitButton as never, …)`**: the test suite itself.
  - **Valid cases**: a plain submit button; `:loading="loading"`; `:disabled="loading"`; `:disabled="!isDirty"`; a static `disabled` attribute; and a non-button element (`<v-text-field :disabled="!isValid" />`).
  - **Invalid cases** (each expects one error with `messageId: 'disabledOnValidity'`): `:disabled="!isValid"` on a submit button; `loading || !isValid`; `!form.isValid.value`; and `isValid === false` on a native `<button>` (without `type="submit"`).

## Relationships
- Imports `submitButton` from `scripts/eslint/submit-button.ts`, the rule under test, and exercises it only through `RuleTester`.

## Notes
- The rule is cast `as never` to bypass typing mismatches between the rule and `RuleTester`'s expected type.
- Several invalid cases omit `type="submit"` (`<v-btn :disabled="loading || !isValid" />`, `<v-btn :disabled="!form.isValid.value" />`, `<button …>`), so the rule evidently does not require that attribute to flag a button. The `v-text-field` valid case shows non-button elements are not flagged.
- The `import { submitButton }` statement sits after the `RuleTester` setup rather than with the other imports.
