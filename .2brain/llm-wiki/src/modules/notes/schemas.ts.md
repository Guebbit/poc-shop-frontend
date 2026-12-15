---
source: src/modules/notes/schemas.ts
source_sha256: 6b823667c65f4d62732a7a99a97ea54a33b842e1598099e87aa40fe5e6619444
context_sha256: 5f12721c0149b78312e75327f3fdcf41aeb45018e46554dfeeb7d69e9f3e4c0c
generated_at: 2026-12-14T11:33:50.699315+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/schemas.ts

## Purpose
Defines the Zod validation schema for the note form, shared by create and edit. Error messages are i18n thunks, so they resolve at parse time. Length bounds come from the generated API contract rather than being restated here.

## Key elements
- `noteFormSchema` (exported): a `z.object` with two fields, `title` and `body`. It has no status field. A new note is always a draft, and status changes go through a separate path.
- `noteTitleSchema` (internal): a required string, at least 1 character and at most `createNoteBodyTitleMax`. It reports `note-form.title-required` or `note-form.title-too-long`.
- `noteBodySchema` (internal): a required string, at least 1 character and at most `createNoteBodyBodyMax`. It reports `note-form.body-required` or `note-form.body-too-long`.

## Relationships
- Imports `translate` from `@/i18n` to produce the localized messages.
- Imports `createNoteBodyTitleMax` and `createNoteBodyBodyMax` from `@api/schemas` (the generated contract).
- `src/modules/notes/views/NoteCreate.vue` and `src/modules/notes/views/NoteEdit.vue` are the neighbors that use this single schema for their forms.
- `src/modules/notes/tests/schemas.spec.ts` covers the validation behavior. `src/modules/notes/tests/schemas-i18n.spec.ts` covers the localized messages.

## Notes
- Messages are wrapped as `error: () => translate(...)`, not plain strings. The locale is therefore read when parsing, not when the module loads.
- A deployment may set a lower body ceiling than the contract. Only the server knows it, so the client schema can't enforce it. The server's 422 reaches the field through `applyServerErrors`.
- The module doc points to `docs/understand/request-flow.md`.
