---
source: src/modules/notes/provided.ts
source_sha256: 7fffa76e0e0a04196f0605f1d752f53cd7d11dcf00ef90700f3047e6b3ff29e0
context_sha256: 5149e734f8216295ab4fc1d3c78d18909570c0f6bedcc0d2fbc3d1e7c07826f6
generated_at: 2026-12-14T11:33:23.675902+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/provided.ts

## Purpose
Defines a typed provide/inject pair that lets a notes screen hand its current note, and one mutation on it, down to descendant components. The key is a `Symbol`-based `InjectionKey`, so a rename is a compile error on both the providing and injecting sides. The file is meant to be deleted if no descendant needs what its screen holds.

## Key elements
- **`ProvidedNote`** (interface): the shape that travels down the tree.
  - `note: Ref<Note | undefined>`: the note the screen shows. It is `undefined` while loading, and descendants treat it as read-only.
  - `changeStatus(event: NoteEvent)`: asks the provider to apply a lifecycle event. It returns `Promise<unknown> | undefined`, and a press made while another event is running answers nothing.
  - `busy: Readonly<Ref<NoteEvent | undefined>>`: the event being applied, or `undefined` when none.
- **`providedNoteKey`**: the `InjectionKey<ProvidedNote>` created with `Symbol('note:provided')`. Because the key carries the type, `inject` needs no annotation.
- **`provideNote(provided)`**: calls Vue's `provide` for every descendant of the calling component.
- **`useProvidedNote()`**: injects the pair and returns it. It throws an `Error` if no ancestor called `provideNote()`.

## Relationships
- Imports the `NoteEvent` type from `src/modules/notes/store.ts`, which defines the lifecycle events that `changeStatus` and `busy` use.
- The screens `src/modules/notes/views/NoteEdit.vue` and `src/modules/notes/views/NoteTarget.vue` are neighbors in the graph. They most likely call `provideNote` as the providing ancestors.
- `src/modules/notes/components/NoteStatusActions.vue` is most likely a consumer that calls `useProvidedNote()` to read `note` and `busy` and to call `changeStatus`.
- `src/modules/notes/tests/provided.spec.ts` tests this file directly. `src/modules/notes/tests/note-status-actions.spec.ts` tests the consuming component.
- `docs/reference/src-modules.md` references this module.

## Notes
- The component that provides the pair owns the request, so it is also the one that toasts and reports failures. Descendants never mutate the note directly.
- `useProvidedNote()` throwing means a missing provider is a wiring mistake, not a case to handle at runtime.
