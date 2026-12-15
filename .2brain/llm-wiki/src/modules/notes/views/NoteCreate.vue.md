---
source: src/modules/notes/views/NoteCreate.vue
source_sha256: 39b35be6cffaf15d49f12367aa081b984bad235c705a7b1f78a693f5f84c2466
context_sha256: 3b4c97c775c156f00a0d0b13ce4872d6015b96c444e9a4915df4b37472534eda
generated_at: 2026-12-14T11:38:28.082285+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/views/NoteCreate.vue

## Purpose
The "create note" page of the notes module. It renders a title and body form inside the shared `FormCard`, validates it, creates the note through the notes store, and then navigates to the new note. A failed create blocks the form in place instead of showing a toast.

## Key elements
- **Named script block**: a plain `<script>` that exports `name: 'NoteCreatePage'`. It gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): supplies `form`, `formErrors`, `showFormErrors`, `isDirty`, `isSubmitting`, `handleSubmit` and `applyServerErrors`.
  - It is validated against `noteFormSchema`.
  - `formElement` is a getter that reads `card.value?.formElement`, so the `<form>` is resolved lazily.
  - `revalidateOn: locale` re-validates when the locale changes.
  - `onInvalid` shows a `generic.fix-errors` toast.
- **`card`**: a template ref to the `FormCard` instance.
- **`useLeaveGuard(isDirty, () => session.isAuth)`**: warns before a half-filled form is lost on navigation. It returns `markSaved`, which lifts the guard after a successful save. The session's `isAuth` is passed in so the guard can tell a forced sign-out from a user's choice.
- **`useBlockingError`**: provides `submitError`, `reportSubmitError` and `clearSubmitError` for the form's own blocking error state.
- **`submitForm`**:
  1. Clears any previous submit error.
  2. Runs `handleSubmit`.
  3. Builds the body with `toRequestBody('CreateNoteBody', { title, body })`, which omits empty fields instead of sending `null`.
  4. Calls `createNote(body)`.
  5. On success, calls `markSaved()`, shows a `note-create-page.success-create` toast, and pushes the `NoteTarget` route with the new note's `id`.
  6. On failure, calls `applyServerErrors`. Errors that don't map to a field go to `reportSubmitError`.
- **Template**:
  - `FormCard` with submit and back-to-`NotesList` actions, and `:loading="isSubmitting"`.
  - A `v-text-field` for the title and a `v-textarea` for the body (6 rows). Both are bound to `form` and show errors via `fieldErrorProps`, only when `showErrors` is true.
  - An `InlineErrorAlert` for `submitError`.
  - A required-fields note.
  - `data-test` attributes: `required-note`, `note-title`, `note-body`, `note-create-error`.

## Relationships
- **`src/modules/notes/store.ts`**: `useNoteStore().createNote` performs the create. A retried submit reuses its `Idempotency-Key`, and the store owns that key.
- **`src/modules/notes/schemas.ts`**: `noteFormSchema` is the validation schema for the form.
- **`src/infrastructure/utils/logger.ts`**: this file doesn't import it directly. The graph link is indirect.
- **`src/modules/account/views/TwoFactorChallenge.vue`**: this file doesn't import it directly. It is a sibling view that probably follows the same form pattern.
- **`src/modules/notes/tests/note-create-view.spec.ts`**: the spec that covers this view.
- **Shared infrastructure**: `FormCard`, `InlineErrorAlert`, `useLeaveGuard`, `useBlockingError`, `toRequestBody`, `routerLinkI18n`, `fieldErrorProps` and `useSessionStore`.

## Notes
- A navigation failure after a successful create is deliberately ignored. The `router.push` call is fire-and-forget (`void`), so it can't turn a completed create into an error. The code comment says vue-router reports failures through `router.onError`.
- Both fields are marked required in the UI with an asterisk (`*`). Whether they are actually required is decided by `noteFormSchema`, which isn't visible here.
- The `eslint-disable` on the `formElement` getter works around TypeScript-ESLint failing to resolve the `FormCard` instance type.
