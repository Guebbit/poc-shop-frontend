---
source: src/modules/notes/views/NotePublished.vue
source_sha256: 5c96e22afbe9bdc1cf1a881fab00fa494896724d503df1c7a1e85fa6428daa2e
context_sha256: 5c6c8a31801f5a5a6cc87318721faf35148229b118878b3904fd5cc6486ee9e0
generated_at: 2026-12-14T11:39:04.222484+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/views/NotePublished.vue

## Purpose
Public page that shows a single published note. It reads the note through the store's `fetchPublished` call, which needs no session. The result is held in local component state, not the signed-in cache. According to the file's module doc, a draft, an archived note and a missing id all answer 404.

## Key elements
- **Named script block**: a plain `<script>` that sets `name: 'NotePublishedPage'`, so devtools and `<KeepAlive>` get a stable name. `<script setup>` can't declare one itself.
- **`id` prop**: optional route note id, from `defineProps`.
- **`note` ref**: holds the `Note`. It is `undefined` while loading.
- **`watch(() => id, ...)`** with `immediate: true`:
  - It clears `note` and returns early if there is no id.
  - Otherwise it calls `fetchPublished(id)` and assigns the result to `note`.
  - It uses the `onCleanup` callback to set a `left` flag. A response that arrives after the id changed or the component unmounted is ignored. It neither sets `note` nor triggers the error handler.
  - Any other failure goes to `onMissingRecord(error)`.
- **`onMissingRecord`**: from `useMissingRecord()`. On a 404 it sends the user to the Error page instead of leaving the placeholders showing.
- **Template**:
  - It uses `ItemDetailLayout` (accent `secondary`) with an `ItemDetailHero`. The hero shows the note title, or `note-published-page.page-title` while loading, plus a `NotebookPen` icon.
  - `CardDetail` shows an optional `LazyImage` cover (`imageUrl` and `thumbnailUrl`, 320×200).
  - Below the cover are the body (`whitespace-pre-line`, `data-test="note-published-body"`) and a "published on" line using `formatDateTime(note.publishedAt)`.
  - While `note` is unset it shows `generic.loading-state`.

## Relationships
- **`src/modules/notes/store.ts`**: provides `useNoteStore().fetchPublished`, the only data source for this view.
- **`src/modules/notes/tests/note-published-view.spec.ts`**: the spec for this view.
- **Shared code**: it also depends on `useMissingRecord` and `formatDateTime` from `@/infrastructure/utils`, the UI components `LazyImage`, `ItemDetailLayout`, `ItemDetailHero` and `CardDetail`, and the `Note` type from `@types`.

## Notes
- The cover image's alt text uses the i18n key `note-target-page.cover-alt`, not a `note-published-page.*` key.
- The hero `description` is always an empty string.
- The module doc says to delete the file if the module has nothing public.
