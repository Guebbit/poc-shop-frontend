---
source: tests/unit/ui/field-error.spec.ts
generated_at: 2026-12-19T12:32:09.487385+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/field-error.spec.ts

## Purpose
Vitest unit tests for `fieldErrorProps`, which builds the binding for a form field's error state. The tests pin one invariant: `aria-invalid` is what a screen reader announces and what the toolkit's `revealErrors()` focuses, so it must follow the messages exactly. It is present when there is a message and absent when there isn't.

## Key elements
- **`describe('fieldErrorProps')`** is the only suite. It imports `fieldErrorProps` from `src/ui/vuetify/field-error.ts` (via the `@/ui/vuetify/field-error.ts` alias).
- **"marks the field invalid while there is a message"**
  - Passing `['Required']` returns `{ 'error-messages': ['Required'], 'aria-invalid': 'true' }`.
  - Passing the bare string `'Required'` also yields `aria-invalid === 'true'`, so a single string is accepted as well as an array.
- **"leaves the field unmarked when the list is empty or absent"**
  - `[]` gives `aria-invalid` as `undefined`.
  - `undefined` gives `{ 'error-messages': [], 'aria-invalid': undefined }`. The messages are normalized to an empty array and the attribute is left unset.

## Relationships
The file has no graph neighbors. Its only dependency is `fieldErrorProps` in `src/ui/vuetify/field-error.ts`, which it tests directly. The doc comment mentions the toolkit's `revealErrors()`, but the file does not import or exercise it.

## Notes
- `aria-invalid` is the string `'true'`, not a boolean.
- When there are no messages, the `aria-invalid` key is still present with the value `undefined`. The `toEqual` assertion in the `undefined` case would also pass if the key were omitted entirely. `toEqual` treats a missing key and an `undefined` value as equal.
