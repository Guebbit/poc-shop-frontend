---
source: src/modules/notes/components/NoteStatusActions.vue
source_sha256: ffa889c8f0e2740bfb97142577222464d34e2ef245650f32f02776c6bf6fead9
context_sha256: 7441df86065e4a426820addedd6151a86f861bdc7c6918911bb3127a52c43ac3
generated_at: 2026-12-14T11:32:12.807898+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/components/NoteStatusActions.vue

## Purpose
A small presentational component that renders one button per lifecycle event (`publish`, `archive`, `unarchive`) that the server has flagged as open in `note.actions`. It makes no decisions about which transitions are allowed. It is also the "injecting half" of a provide/inject pair: it is a separate component so the provided value crosses a component boundary.

## Key elements
- `useProvidedNote()` supplies `note`, `changeStatus` and `busy`.
  - `note` is a ref to the shown note, which may be unset while loading.
  - `changeStatus` is the mutation to request.
  - `busy` is the event being applied right now, or `undefined`.
- `EVENTS` is a constant list `['publish', 'archive', 'unarchive']` of type `NoteEvent`. It sets button order only.
- `openEvents` is a computed value. It filters `EVENTS` by `note.value?.actions[event]`, so it is empty while the note is loading.
- Template:
  - A `div[data-test="note-status-actions"]` wraps one tonal primary `v-btn` per open event.
  - Each button has `data-test="note-move-<event>"`.
  - Its label is the i18n key `note-status-actions.event-<event>`.
  - Clicking it calls `changeStatus(event)`.
  - The button whose event is in progress shows `loading`. All other buttons are `disabled` while any event is busy.

## Relationships
- `src/modules/notes/provided.ts`: provides `useProvidedNote`, which this component imports and reads.
- `src/modules/notes/store.ts`: provides the `NoteEvent` type, imported as a type only.
- `src/modules/notes/views/NoteEdit.vue` and `src/modules/notes/views/NoteTarget.vue`: neighbors in the module graph, likely the screens that provide the note value this component reads. The file content doesn't show the interaction directly.
- `src/modules/notes/tests/note-status-actions.spec.ts`: the spec for this component. It can target the `data-test` hooks above.
- `src/modules/notes/index.ts`: a neighbor in the module graph. The file content doesn't show how they interact.

## Notes
- The server's `note.actions` is the only source of which buttons appear. Don't add client-side permission logic here.
- Adding a new event requires extending `EVENTS`, the `NoteEvent` type, and the `note-status-actions.event-*` translation keys.
- Per the module header, delete this component if no control hangs off a server-listed set.
