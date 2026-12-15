---
source: src/modules/locales/tests/translation-drafts.spec.ts
source_sha256: 5aa9a3eef7ae1a32d8e8a649ead0eac9b25216e78f58bfbee4aa60d5ec7cebfd
context_sha256: 34d048fd89706dad7a1f1585d843186ba210c02d7b909f4ba28fc57a1dcf705d
generated_at: 2026-12-14T11:29:43.109257+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/translation-drafts.spec.ts

## Purpose
Vitest spec for `toUpdateEntityTranslationsBody`. It checks the save body sent by the entity-translations editor. A blank field is sent as `null`, so the stored value is cleared and never dropped from the body.

## Key elements
- `describe('toUpdateEntityTranslationsBody')` holds three cases.
- **Blank field case:** `{ it: { title: 'Ciao', description: '' } }` becomes `{ it: { fields: { title: 'Ciao', description: null }, origin: 'human' } }`.
- **All-blank locale case:** `{ it: { title: '', description: '' } }` is kept as a locale with all-null fields: `{ title: null, description: null }`, `origin: 'human'`.
- **Removed locale case:** `{ it: null }` stays `{ it: null }`.

## Relationships
- Imports `toUpdateEntityTranslationsBody` from `../domain` (`src/modules/locales/domain/index.ts`). The function under test is implemented in `src/modules/locales/domain/translation-drafts.ts`, which is the neighbor listed for it.
- The spec uses only the function's input and output. It has no other dependencies besides `vitest`.

## Notes
- Every non-removed locale in the output gets `origin: 'human'`.
- Blank fields are converted to `null` and kept in `fields`, even when every field in the locale is blank. The locale is not omitted.
- The tests only use blank strings (`''`) as blank input. They don't cover whitespace-only strings or other blank forms.
