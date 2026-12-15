---
source: src/ui/vuetify/field-error.ts
source_sha256: 180c53642a6d0f3f35a8571b6bcbcb231a4733295bd72e3bffdbe3c746006025
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:33:22.079453+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/vuetify/field-error.ts

## Purpose
Provides a single helper that binds a form field's error state in two ways at once. It sets Vuetify's `error-messages`, which is the visible message. It also sets `aria-invalid`, which screen readers announce and which the form toolkit's `revealErrors()` looks for when it focuses the first invalid field. Components spread the result with `v-bind`.

## Key elements
- `fieldErrorProps(errors)`: takes a string, a readonly string array, or `undefined`. It returns an object with two keys:
  - `'error-messages'`: the given errors, or `[]` if `errors` is `undefined`.
  - `'aria-invalid'`: `'true'` when `errors` is non-empty, otherwise `undefined`.

## Relationships
No graph neighbors. The file has no imports. The doc comment says it is meant to be spread onto fields with `v-bind` and that the form toolkit's `revealErrors()` relies on `aria-invalid`. Neither of those is imported or called here.

## Notes
- `aria-invalid` is `undefined`, not `'false'`, when the field is valid. Vue omits the attribute in that case.
- An empty string is falsy, so it counts as valid. An empty array is also valid, because the check is `errors.length > 0`.
- `error-messages` is never `undefined`. It falls back to `[]`.
