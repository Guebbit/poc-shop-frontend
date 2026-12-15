---
source: src/modules/notes/tests/schemas-i18n.spec.ts
source_sha256: 8d97add0fdcc6db4171c0eb64546244dbbaf0bf0297bb21dcef0d6623aa4af72
context_sha256: d6dc358c811eea854ccc6d03f796bb7fdbc0194851644f584f289779c5a5d46d
generated_at: 2026-12-14T11:37:37.539509+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/schemas-i18n.spec.ts

## Purpose
Vitest spec proving that the notes module's `noteFormSchema` and its English and Italian locale dictionaries agree: validation messages follow the active locale. The general mechanism (thunked Zod messages re-resolving at parse time) is tested elsewhere, in `tests/cross-cutting/schemas-i18n.spec.ts`. This file covers only the notes-specific schema and dictionaries, so it lives with the domain.

## Key elements
- `setLocale(locale)`: calls `loadLocale` from `@/i18n`, then awaits `nextTick()` so reactivity settles.
- `messagesForEmptyTitle()`: parses `{ title: '', body: 'A body' }` with `noteFormSchema.safeParse` and returns the issue messages, or `[]` if there is no error.
- `beforeAll`: runs `wireModulesIntoCore()` and sets the locale to `en`.
- `afterEach`: resets the locale to `en`.
- Test 1: the same schema object yields the English `note-form.title-required` message, then the Italian one after switching to `it`.
- Test 2: parsing `{}` yields exactly `[title-required, body-required]` from the English dictionary, not the parser's default wording.

## Relationships
- `src/modules/notes/schemas.ts`: provides `noteFormSchema`, the schema under test.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore()`, which wires the modules into the core before the tests run.

## Notes
- It uses the real vue-i18n instance rather than a mocked `t`. A mock would only show that a key was looked up, and that stays true even if the message is frozen in the wrong language.
- The `afterEach` reset keeps the Italian switch in one test from leaking into the next.
- Test 1 uses `expect.arrayContaining`, while test 2 asserts the full ordered list of messages.
