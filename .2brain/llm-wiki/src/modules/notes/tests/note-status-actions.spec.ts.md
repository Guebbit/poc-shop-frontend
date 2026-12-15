---
source: src/modules/notes/tests/note-status-actions.spec.ts
source_sha256: d0f0a8b94e63d8e44c4d97c763a241227516a8050681814e3ccb61cc851cde35
context_sha256: e79ec9a9c0b8a8bf2f1e11ee944c70752908fc423824bf17f983b558835db13b
generated_at: 2026-12-14T11:36:07.151710+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/note-status-actions.spec.ts

## Purpose
Vitest spec for the `NoteStatusActions` component, the injecting half of the provide/inject pair for notes. It checks that the component renders only the status-change buttons the server flagged open in the note's `actions`, and that clicking one calls the provider's `changeStatus`, not the store.

## Key elements
- `mountUnder(open, changeStatus?, busy?)`:
  - Mounts `NoteStatusActions` inside a throwaway `Provider` component.
  - The provider calls `provideNote` with a draft note (id `'a'`) built by `aNote`. Its `actions` flags `publish`, `archive` and `unarchive` come from `open`. `update` and `delete` are always `true`.
  - If `open` is `undefined`, the note ref is `undefined`, which simulates loading.
  - `changeStatus` defaults to a `vi.fn()` that resolves. `busy` defaults to an empty ref.
  - It awaits `loadLocale('en')`, then mounts with the `vuetify` and `i18n` plugins.
- `offered(wrapper)`: returns the `data-test` attributes of all `[data-test^=note-move-]` buttons.
- Tests:
  - `it.each` over `['publish','archive']`, `['archive']`, `['unarchive']` and `[]` checks that exactly the matching `note-move-*` buttons render.
  - No buttons render while the note is still loading.
  - Clicking `note-move-publish` calls `changeStatus('publish')`.
  - When `busy` is `'publish'`, that button has `aria-busy="true"` and is not disabled, and the other button is disabled.
  - When nothing is busy, no button is `aria-busy` or disabled.

## Relationships
- `src/modules/notes/components/NoteStatusActions.vue`: the component under test.
- `src/modules/notes/provided.ts`: supplies `provideNote`, used to inject `note`, `changeStatus` and `busy`.
- `src/modules/notes/store.ts`: only the `NoteEvent` type is imported. The store is never used, because the component should go through the provider.
- `tests/support/unit/fixtures-notes.ts`: supplies the `aNote` fixture builder.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load, before the tests run.

## Notes
- Button visibility is driven only by the server-supplied `actions` flags. The tests don't cover any client-side rule about which events a status allows, even though the note is always a `draft`.
- Tests return promises rather than using `async/await`.
