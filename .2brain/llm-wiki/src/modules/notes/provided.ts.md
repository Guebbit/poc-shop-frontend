---
source: src/modules/notes/provided.ts
source_sha256: 7fffa76e0e0a04196f0605f1d752f53cd7d11dcf00ef90700f3047e6b3ff29e0
context_sha256: c4a3c482e8f5b75fe6e05e68b11557bbffd2af24112fbb1e7cc19dc093871ba1
generated_at: 2026-12-19T11:29:50.917326+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/provided.ts

## Purpose
Defines a typed provide/inject pair that lets a notes screen hand its current note, and one allowed mutation, down to descendant components. A `Symbol`-based `InjectionKey` carries the value's type, so `inject` needs no annotation. A rename is a compile error on both the providing and consuming side. The file can be deleted if no descendant needs what its screen holds.

## Key elements
- `ProvidedNote` (interface): the shape handed down the tree.
  - `note: Ref<Note | undefined>`: the note the screen shows. It is `undefined` while loading, and descendants treat it as read-only.
  - `changeStatus(event: NoteEvent)`: asks the provider to apply a lifecycle event. It returns `Promise<unknown> | undefined`. The doc comment says a press made while another event is running "answers nothing".
  - `busy: Readonly<Ref<NoteEvent | undefined>>`: the event being applied, or `undefined` when none.
- `providedNoteKey`: the `InjectionKey<ProvidedNote>`, created with `Symbol('note:provided')`.
- `provideNote(provided)`: calls Vue's `provide` so every descendant of the calling component receives the pair.
- `useProvidedNote()`: injects the pair. It throws an `Error` if no `provideNote()` ancestor exists.

## Relationships
- `src/modules/notes/store.ts`: supplies the `NoteEvent` type (imported as a type) used by `changeStatus` and `busy`.
- `@types`: supplies the `Note` type.
- `src/modules/notes/views/NoteEdit.vue` and `src/modules/notes/views/NoteTarget.vue` are the screen-level neighbors, so they are the likely providers. `src/modules/notes/components/NoteStatusActions.vue` is the likely descendant consumer. The file itself doesn't name them.
- `src/modules/notes/tests/provided.spec.ts` and `src/modules/notes/tests/note-status-actions.spec.ts` cover this module and the consuming component.

## Notes
- The component that provides the pair owns the request. The design comment says it is also the one that toasts and reports a failure, so descendants only ask for a change and never mutate `note` directly.
- A missing provider is treated as a wiring mistake and fails loudly, not with a fallback value.
