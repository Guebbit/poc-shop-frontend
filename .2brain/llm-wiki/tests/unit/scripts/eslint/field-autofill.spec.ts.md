---
source: tests/unit/scripts/eslint/field-autofill.spec.ts
source_sha256: 3a740d0d9dbcf1d95bf6e8b907222ffde10c80229e7f330212775830fa5a233c
context_sha256: 8bfe6cbc0fbc3c07b7a4a07f68e2201bc0921b4c5388a8cf851da0bbe5c24a6c
generated_at: 2026-12-14T15:02:22.893629+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/field-autofill.spec.ts

## Purpose
Vitest unit tests for the `field-autofill` ESLint rule. The rule reports text fields that lack `autocomplete` or `name`, or whose `autocomplete` token does not match the field's `type`, `inputmode` and `spellcheck`. The tests run the rule over `.vue` templates, so the Vue template parser is exercised.

## Key elements
- **RuleTester setup**: `RuleTester.describe` and `RuleTester.it` are assigned from vitest, because vitest has no globals and RuleTester looks for its runner on those statics.
- **`tester`**: a `RuleTester` configured with `vue-eslint-parser`, using `@typescript-eslint/parser` for script blocks.
- **`sfc(template)`**: helper that wraps a template string in `<template>…</template>` and gives it a placeholder `.vue` filename, so the template is parsed as a Vue single-file component.
- **`tester.run('field-autofill', fieldAutofill as never, …)`**: the valid and invalid cases.

Message IDs covered by the invalid cases:
- `missingAutocomplete`, with suggestion `addAutocompleteOff`.
- `missingName`.
- `emailType` and `telType`, with suggestion `addType`.
- `codeInputmode`, with suggestion `addInputmode`.
- `spellcheck`, with suggestion `addSpellcheck`.

## Relationships
Imports `fieldAutofill` from `scripts/eslint/field-autofill.ts` and is its only test. The expectations (message IDs, suggestion outputs and which elements are checked) define that rule's behavior.

## Notes
- Suggestions append the attribute at the end of the element's attributes. Examples: `type="email"`, `inputmode="numeric"` and `spellcheck="false"` all come after the existing attributes.
- A wrong existing value, such as `inputmode="text"` or `spellcheck="true"`, is reported with no suggestion, since appending would duplicate the attribute.
- Bound attributes (`:autocomplete`, `:type`, `:inputmode`, `:spellcheck`) cannot be read statically, so the checks that depend on them stay quiet. A `v-bind="props"` spread suppresses reports entirely.
- Valid cases show that:
  - `v-text-field` and `VTextField` (kebab and Pascal case) are both checked, along with `v-otp-input` and a plain `<input>`.
  - `v-autocomplete` and `v-combobox` with `autocomplete="off"` are accepted.
  - Non-text inputs (checkbox, file, hidden, date) and non-field elements are ignored.
- A token with a section prefix (`autocomplete="section-a email"`) is still matched as `email`. It is reported both for `type="text"` and for the missing `spellcheck`.
- `one-time-code` accepts `inputmode` `numeric` or `decimal`.
- `username` and `email` require `spellcheck="false"`.
- The rule is cast with `as never` to satisfy `RuleTester`'s types.
