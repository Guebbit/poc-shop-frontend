---
source: src/modules/notes/views/NotesList.vue
source_sha256: 6fdcbbf5eb4d6704114e23935e6753e2edf198e822dab7c713d7792a0f895faf
context_sha256: f82e7a33c002885ea04de6fd62dd815290b274f631240311c28e230a5578150b
generated_at: 2026-12-14T11:39:41.281660+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/views/NotesList.vue

## Purpose
The notes module's list screen (component name `NotesListPage`). It connects the note store's paginated search to a filter form (text, status, page size) and a server-sorted `DataTable`. Filters, page and sort are mirrored into the URL so a view can be linked. Row actions follow each row's `actions` flags.

## Key elements
- **Dual script blocks**: a plain `<script>` sets `name: 'NotesListPage'` for devtools and `<KeepAlive>`. `<script setup>` holds the logic.
- **Store wiring**: `useNoteStore()` supplies `watchNotesSearch` and `deleteNote`. `storeToRefs` exposes `filters`, `pageItemList`, `pageCurrent`, `pageSize`, `pageTotal` and `loading`.
- **`statusOptions`**: a computed list of localized status options. The "any" option uses `value: null`, not `undefined`, because Vuetify would read `undefined` as "use the title".
- **`statusChoice`**: from `useAnyFilterChoice`. It maps `null` (shown as "any") to no `status` filter in the store.
- **`statusColor`**: a map from `NoteStatus` (`draft`, `published`, `archived`) to a theme colour for the status chip.
- **`tableHeaders`**: computed localized columns: title, status, owner (`userId`), publication (`publishedAt`), created at, and a synthetic `actions` column.
- **`publicationText(note)`**: calls `publicationOf(note)` to get `state` and `firstPublishedAt`. It renders them with `note-publication.<state>` and `formatDate`.
- **`useListUrlState`**: syncs `filters`, page and page size to the URL. Its params are `text`, `status` and `sort`. It returns `syncUrl`.
- **`watchNotesSearch({ onError })`**: returns `search` and `error`. Failures are shown as toasts via `notifyErrorMessages`. `error` switches the table's empty text between "load failed" and "no data".
- **`useListSearch`**: provides `handleSearch` and `handleReset`. Both restart from page 1 and call `syncUrl` through `onApplied`.
- **`sortableKeys` and `useServerSort`**: `sortFieldsOf(NoteSortItem)` lists the columns the API can sort by. `sortBy` is stored in `filters.sort`, and a change triggers `handleSearch`.
- **`useBlockingError` and `useRowActions`**: `rowActionError` feeds a single `InlineErrorAlert` above the table. `runConfirmed` runs the confirm, delete and toast pipeline.
- **`handleDelete(note)`**: confirms, calls `deleteNote(note.id)`, and shows a success toast.
- **`rowActionSize`**: from `useTouchFriendlySize`, so row buttons are larger on small screens.

## Template
- A filter card holds a text field, a status select (which searches on change), `PageSizeSelect` and `ListSearchActions`. It sits in a `<form>` whose submit calls `handleSearch`.
- A Create button, linking to the `NoteCreate` route, appears only if `session.can('create', 'Note')`.
- `DataTable` has slots for `status` (a chip with `data-test="note-status"`), `publishedAt`, `createdAt` and `actions`.
- The actions cell has View (always shown, links to `NoteTarget`), Edit (`item.actions.update`, links to `NoteEdit`) and Delete (`item.actions.delete`, disabled while `loading`).

## Relationships
- **`src/modules/notes/enums.ts`**: supplies `NoteStatus` for the status options, colours and URL param, and `NoteSortItem` for the sortable columns.
- **`src/modules/notes/domain/index.ts` and `src/modules/notes/domain/publication.ts`**: `publicationOf` is imported from the domain barrel (`index.ts`) and drives the publication column text. The barrel is the import path, so `publication.ts` is presumably where the function is defined.
- **`src/modules/notes/store.ts`**: `useNoteStore` supplies the filters, pagination state, the search watcher and `deleteNote`.
- **`src/modules/notes/tests/notes-list-view.spec.ts`**: the spec for this view.
- **Shared infrastructure**: `useSessionStore` (create permission), the UI composables and molecules, and `DataTable`, all imported from `@/ui` and `@/infrastructure`.

## Notes
- Edit and Delete visibility comes from each row's `actions` flags. Only Create asks `session.can`, because it has no row.
- Sorting is done by the server. A header click writes `sort` into the URL state and re-searches from page 1. Columns outside `NoteSortItem` are inert.
- A failed search shows a toast, not a blocking alert. A failed delete shows the inline `rowActionError` alert.
