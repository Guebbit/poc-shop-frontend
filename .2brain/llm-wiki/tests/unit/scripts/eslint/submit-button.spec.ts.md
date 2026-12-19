---
source: tests/unit/scripts/eslint/submit-button.spec.ts
source_sha256: 81fdc31bd107ecbc96c63899c482d6e7ab611f6f704d21f68116bf47fcc03c9e
context_sha256: 4d1bf79556afe5d58a504f5d03e9ecd84aba03c10541bbabe682b8b28a9fe01f
generated_at: 2026-12-19T12:29:08.641845+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/submit-button.spec.ts

## Purpose
Unit tests for the custom ESLint rule `submitButton` (`scripts/eslint/submit-button`). The rule reports a button that is greyed out by `isValid`. A button disabled while sending or while nothing changed stays allowed.

## Key elements
- **`RuleTester` setup**: `RuleTester.describe` and `RuleTester.it` are set to vitest's `describe` and `it`, because vitest has no globals and `RuleTester` looks for its runner on those statics.
- **`tester`**: a `RuleTester` configured with `vue-eslint-parser`. It uses `@typescript-eslint/parser` for script blocks, `ecmaVersion: 'latest'` and `sourceType: 'module'`. Templates are therefore parsed.
- **`sfc(template)`**: a helper that wraps a template string in `<template>…</template>` and returns `{ code, filename }`. The filename is a fixed placeholder `.vue` name, so the source is treated as a Vue file.
- **`tester.run('submit-button', submitButton as never, …)`**: the test cases.
  - **Valid cases**:
    - `<v-btn type="submit" />`
    - `:loading="loading"`
    - `:disabled="loading"`
    - `:disabled="!isDirty"`
    - a bare `disabled` attribute
    - a `<v-text-field>` with `:disabled="!isValid"`, which is not a button
  - **Invalid cases**: each expects one error with `messageId: 'disabledOnValidity'`.
    - `:disabled="!isValid"` on a submit `v-btn`
    - `:disabled="loading || !isValid"`
    - `:disabled="!form.isValid.value"`
    - `<button :disabled="isValid === false">`

## Relationships
- Imports `submitButton` from `scripts/eslint/submit-button.ts`, the rule under test. It is cast `as never` to satisfy `RuleTester`'s typing.

## Notes
- The invalid cases show the rule is not limited to `type="submit"`. It also flags a `v-btn` without a type and a native `<button>`.
- It matches `isValid` inside compound expressions, member access (`form.isValid.value`) and comparisons.
- `v-text-field` is not flagged, so the rule is limited to buttons.
- The `submitButton` import sits below the tester setup rather than at the top of the file.
