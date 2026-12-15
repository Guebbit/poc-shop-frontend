---
source: src/modules/notes/tests/schemas.spec.ts
source_sha256: c356aa357819422b6fcfc635c2651029dda6f88786a47a3b7a4d4ca8e974857a
context_sha256: f0845027fab40422d3a729dbbe1bcb6453fd187cdce02a596ddc5a475b9712c6
generated_at: 2026-12-14T11:37:42.550591+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/schemas.spec.ts

## Purpose
Vitest spec for `noteFormSchema`, the validation schema used by the note create and edit forms. It checks what the form accepts and refuses. Length bounds come from the generated API contract instead of being hard-coded in the tests.

## Key elements
- `VALID`: a baseline submission (`title: 'A title'`, `body: 'A body'`) that the tests spread and override.
- **Status is ignored**: parsing `{ ...VALID, status: 'published' }` returns exactly `VALID`, so the form schema drops `status`.
- **Accepts valid input**: a title and a body pass `safeParse`.
- **Empty fields**: `it.each(['title', 'body'])` checks that an empty string for either field fails.
- **Title ceiling**: a title of `createNoteBodyTitleMax` characters passes, and one of `createNoteBodyTitleMax + 1` fails.
- **Body ceiling**: a body of `createNoteBodyBodyMax` characters passes, and one of `createNoteBodyBodyMax + 1` fails.

## Relationships
- Imports `noteFormSchema` from `../schemas` (`src/modules/notes/schemas.ts`), which is the only unit under test.
- Imports `createNoteBodyTitleMax` and `createNoteBodyBodyMax` from `@api/schemas`, the generated contract. The tests therefore track the contract's limits if they change.

## Notes
- The module doc says status "has its own door", meaning it is not set through the note form.
- The boundary tests cover exactly the limit and one past it, for both title and body.
