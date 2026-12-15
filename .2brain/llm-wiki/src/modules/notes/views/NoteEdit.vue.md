---
source: src/modules/notes/views/NoteEdit.vue
source_sha256: 89fae4bf17864593e249b888aa966174a878bcd96e0be742b5231ade51da95c8
context_sha256: d5d6c0365b27386aca76c96163b794134166404f584401cf77dbb2c42ef7f84c
generated_at: 2026-12-14T11:38:51.444936+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/views/NoteEdit.vue

## Purpose
Edit screen for a single note (component name `NoteEditPage`). It hydrates a form from the cached note matching the route `id`, sends only the changed fields as a PATCH, and optionally uploads a cover image. It surfaces a "note changed since loaded" (412) conflict with a "reload latest" path. Status is not an editable field. It is handled by server-listed transitions, and the form becomes read-only when the note's `actions.update` is `false`.

## Key elements
- **Props**: `id?: string`, the route note id.
- **Form** (`useStructureFormValidation` with `noteFormSchema`): fields `title`, `body`, `imageUpload`. It provides validation errors, `isDirty`, `isSubmitting`, `resetForm`, `handleSubmit` and `applyServerErrors`. Invalid submits toast `generic.fix-errors`. Validation re-runs when the locale changes.
- **`activateAutoHydrate`**: fills `title` and `body` from `currentNote`. It is wrapped in `holdWhileSubmitting` so hydration pauses during a save.
- **`useLeaveGuard(isDirty, () => session.isAuth)`**: warns before leaving a dirty form. `markSaved()` lifts the warning after a successful save.
- **`submitForm`**:
  1. Clears the form error.
  2. Runs `handleSubmit`. It is a no-op without an `id`.
  3. Builds the body with `toRequestBody('UpdateNoteByIdBody', …, currentNote)`, which diffs against the loaded record.
  4. Calls `updateNote(id, changes)`.
  5. If a file was picked, calls `setCover` through `trackUpload` for progress.
  6. On success, clears `imageUpload`, calls `markSaved()` and shows a success toast.
  7. On failure, a 412 goes to `handleStaleSave`. Other errors go to `applyServerErrors`, and unmapped ones go to `reportFormError`.
- **`useStaleRecord`**: provides `isStale`, `handle` and `reloadLatest`. `reloadLatest` calls `fetchNote(id, { forced: true })` to bypass the cache. This refreshes the form and the `ETag` for the next save.
- **`useBlockingError`**: provides the in-place form error (`formError`, `reportFormError`, `warnFormError`, `clearFormError`).
- **`mayEdit`**: computed, `currentNote.actions.update !== false`. It is true while loading. When false, an info alert (`data-test="note-read-only"`) shows and the fieldset is disabled.
- **`useNoteTransition(() => id)`**: returns `changeStatus`, `busy` and `error`. These are passed to `provideNote`.
- **`watchNote(() => id, { onError: onMissingRecord })`**: selects and hydrates the note on id change. A 404 or 403 goes to the Error page through `useMissingRecord`.
- **`heroTitle`**: the note title, else the route id, else the page title.
- **`asideFields`**: created and updated timestamps, formatted with `formatDateTime`, as `DetailFieldRow[]` for the aside card.
- **Template**: `ItemDetailLayout` with `ItemDetailHero` and `CardDetail`. The form has a `v-text-field` for the title, a `v-textarea` for the body, `FormImageUpload` for the cover, and submit and reset buttons. `InlineErrorAlert` uses a `warning` type when stale and an `error` type otherwise. The fieldset is disabled while `loading` or when `!mayEdit`.

## Relationships
- **`src/modules/notes/store.ts`** (`useNoteStore`): supplies `watchNote`, `updateNote`, `setCover` and `fetchNote`, plus the reactive `currentNote` and `loading`.
- **`src/modules/notes/schemas.ts`**: `noteFormSchema` validates the form.
- **`src/modules/notes/provided.ts`**: `provideNote({ note, changeStatus, busy })` shares the note and status-transition state with descendants.
- **`src/modules/notes/components/NoteStatusActions.vue`**: the component that consumes the provided note and transition state to render the server-listed status moves. The visible part of this file does not render it, so it may sit in the unseen remainder of the template.
- **`src/modules/notes/composables/use-note-transition.ts`**: the same status-change composable the detail screen uses.
- **`src/infrastructure/utils/logger.ts`**: listed as a neighbor, but no use of it is visible in the shown portion.
- **`src/modules/account/views/TwoFactorChallenge.vue`**: listed as a neighbor, but no direct interaction is visible in the shown portion.
- **`src/modules/notes/tests/note-edit-view.spec.ts`**: the spec for this view.
- **Shared infrastructure and UI**: `useSessionStore`, `useLeaveGuard`, `holdWhileSubmitting`, `useStaleRecord`, `useBlockingError`, `useMissingRecord`, `useAxiosUploadProgress`, the form and formatter utils, and the `ItemDetailLayout`, `CardDetail`, `RecordAsideCard`, `ItemDetailHero`, `InlineErrorAlert` and `FormImageUpload` components.

## Notes
- The file has two script blocks. The plain `<script>` only sets the component `name`, because `<script setup>` cannot.
- Only changed fields are sent, so an unchanged form produces a diff-based body rather than a full overwrite.
- The picked cover file is cleared after a successful save so the next save does not re-upload the same bytes.
- The route's coarse `meta.can` check admits the user, but the row's `actions.update` has the final say.
- Design background is in `docs/understand/request-flow-strategies.md#conditional-writes`.
