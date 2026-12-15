---
source: tests/unit/ui/field-error.spec.ts
generated_at: 2026-12-14T15:08:55.653706+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/field-error.spec.ts

## Purpose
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
