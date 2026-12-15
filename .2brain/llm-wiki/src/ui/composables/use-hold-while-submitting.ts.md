---
source: src/ui/composables/use-hold-while-submitting.ts
source_sha256: 2ad38d064c6ce3a35c9db0abefb8aae4e20413c66ac5f0fb5dac64b387193f3e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:25:20.094480+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-hold-while-submitting.ts

## Purpose
Keeps an edit form's hydration source still while a save is in flight. The store's update is optimistic: it patches the record, then restores the old one if the save fails. If that record fed `activateAutoHydrate` directly, the rollback would overwrite what the user typed. This composable ensures a change the server did not confirm never reaches the form.

## Key elements
- **`holdWhileSubmitting<T extends object>(busy, source)`** is the only export. It returns a `ComputedRef<T | undefined>` of the form data to hydrate from.
  - `busy`: a `Readonly<Ref<boolean>>` that says whether a save is in flight. The doc comment names `useStructureFormValidation().isSubmitting` as the intended value.
  - `source`: a function that reads the record into the form's shape. It returns `undefined` until the record is loaded.

## Relationships
No graph neighbors. The file imports only `computed`, `ComputedRef` and `Ref` from `vue`. According to its doc comments, it is meant to sit between `useStructureFormValidation().isSubmitting` and `activateAutoHydrate`, but neither is imported here.

## Notes
- While `busy` is true, the computed returns the last held value and does not call `source()`.
- When `busy` is false, it calls `source()` and compares the result with the held value using `JSON.stringify`. It replaces the held value only if the two differ. This is structural equality, because the record's identity changes on every patch and rollback.
- An equal record therefore returns the same object. A rolled-back save (the old content again) triggers no hydration. A saved one (new content) does, and that content also becomes the form's new baseline.
- The held value lives in a closure variable, so each call creates independent state.
- Because the comparison uses `JSON.stringify`, equality ignores anything JSON cannot represent. `T` should be JSON-serializable form data.
