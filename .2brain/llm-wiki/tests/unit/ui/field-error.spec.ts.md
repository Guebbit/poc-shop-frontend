---
source: tests/unit/ui/field-error.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:08:55.653706+00:00
=======
generated_at: 2026-12-19T06:47:13.489551+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/field-error.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `fieldErrorProps`, the helper in `src/ui/vuetify/field-error.ts` that builds a single binding for a form field's error state. The tests guard the invariant that `aria-invalid` tracks the error messages exactly. A screen reader announces it, and the toolkit's `revealErrors()` focuses on it.

## Key elements
- `describe('fieldErrorProps')` contains two cases:
  - **Marks the field invalid while there is a message:** `fieldErrorProps(['Required'])` equals `{ 'error-messages': ['Required'], 'aria-invalid': 'true' }`. A bare string (`'Required'`) also yields `aria-invalid === 'true'`.
  - **Leaves the field unmarked when the list is empty or absent:** `fieldErrorProps([])` has `aria-invalid` undefined. `fieldErrorProps(undefined)` equals `{ 'error-messages': [], 'aria-invalid': undefined }`.

## Relationships
- Imports `fieldErrorProps` from the module aliased as `@/ui/vuetify/field-error.ts`, the only unit under test.
- The graph lists no neighbors for this file.

## Notes
- The `aria-invalid` value is the string `'true'`, not a boolean. When there are no messages, it is `undefined` (the key is present with an undefined value), not `'false'`.
- `error-messages` is normalized to an array: `undefined` becomes `[]`. The test does not assert what a bare string becomes in `error-messages`.
=======
Vitest unit tests for `fieldErrorProps`, the helper in `src/ui/vuetify/field-error.ts` that produces a field's error-state binding. The tests pin down one rule: `aria-invalid` must track the error messages exactly. It is present when there is a message and absent when there is none. A screen reader announces it, and the toolkit's `revealErrors()` focuses on it.

## Key elements
- `describe('fieldErrorProps')` contains two tests.
- **"marks the field invalid while there is a message"**
  - `fieldErrorProps(['Required'])` must equal `{ 'error-messages': ['Required'], 'aria-invalid': 'true' }`.
  - A plain string argument (`'Required'`) must also give `aria-invalid` of `'true'`.
- **"leaves the field unmarked when the list is empty or absent"**
  - `fieldErrorProps([])` must leave `aria-invalid` undefined.
  - `fieldErrorProps(undefined)` must equal `{ 'error-messages': [], 'aria-invalid': undefined }`.

## Relationships
The file has no graph neighbors. It imports `fieldErrorProps` from `@/ui/vuetify/field-error.ts`, the code under test. The header comment refers to the toolkit's `revealErrors()`, but the test doesn't import or exercise it.

## Notes
- `aria-invalid` is the string `'true'`, not a boolean.
- When there are no messages, the `aria-invalid` key is still present with the value `undefined`. The `undefined`-input test uses `toEqual`, which treats a missing key and an `undefined` value as equal, so the test doesn't distinguish the two.
- For absent input, `error-messages` is normalized to `[]`.
- A single string is accepted as input, in addition to an array.
>>>>>>> core
