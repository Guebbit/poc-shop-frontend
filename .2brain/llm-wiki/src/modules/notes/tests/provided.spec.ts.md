---
source: src/modules/notes/tests/provided.spec.ts
source_sha256: 38c904d2d8ebb641f165280987cfbab6d90421dbdddf92a12e3fab68f44c8746
context_sha256: fdf15d0b180502b8b3c66880c4ab320d7337117de79e885909c45b26306ae97c
generated_at: 2026-12-14T11:37:01.936057+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/provided.spec.ts

## Purpose
Unit tests for `src/modules/notes/provided.ts`, the typed provide/inject pair for sharing a note. The tests mount a real parent/child component tree, since `provide`/`inject` only work inside a component instance. They check that a descendant receives the same ref and the same mutation the provider holds.

## Key elements
- **`childContext`**: a module-level variable. `Child` writes `useProvidedNote()` into it during setup, and the tests read it afterwards. It is module-level because the lint forbids render functions in nested scopes.
- **`Child`**: a component that calls `useProvidedNote()` and renders the note's title, or `'none'` if there isn't one.
- **`mountPair(provided)`**: builds a `Parent` that calls `provideNote(provided)` and renders `Child` inside a `div`, then mounts it.
- **`AN_NOTE`**: a fixture note (`id: 'a'`, `title: 'Hello'`) built with `aNote`.
- **`provideNote` tests**:
  - The descendant gets the identical `note` ref and `changeStatus` function (checked with `toBe`).
  - Changing the provider's ref is reflected in the child. The rendered text starts as `'Hello'`, and `childContext.note.value.title` becomes `'Changed'` after `nextTick`.
  - Calling `changeStatus('publish')` from the descendant reaches the provider's mock.
- **`useProvidedNote` test**: mounting `Child` with no provider throws `useProvidedNote() needs a provideNote() ancestor` instead of returning `undefined`. It first expects Vue's missing-injection warning.
- **`providedNoteKey` test**: the key is a `symbol` whose string form contains `note:provided`. A symbol avoids the string collisions a magic string would allow.

## Relationships
- Imports `provideNote`, `useProvidedNote`, `providedNoteKey` and the `ProvidedNote` type from `../provided`. That module is the code under test.
- Uses `aNote` from `tests/support/unit/fixtures-notes.ts` to build the fixture note.
- Uses `expectWarning` from `tests/support/unit/expect-warning.ts` to assert the Vue warning `injection "Symbol(note:provided)" not found` in the no-provider test.
- Imports the `Note` type from `@types`.

## Notes
- `childContext` is shared state across tests. Each test relies on its own `mountPair` call to overwrite it.
- The `ProvidedNote` shape used here is `note` (a ref), `changeStatus` (a function) and `busy` (a ref).
