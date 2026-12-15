---
source: src/modules/locales/domain/translation-drafts.ts
source_sha256: c4827cd4c05acdd27685eddff0e29196aa7bc5e8e14de1c66a55d780ce0a836b
context_sha256: 81495dc18917919f50569e86dec982223499df707b1dea9e3a66bd8807226378
generated_at: 2026-12-14T11:24:34.764750+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/domain/translation-drafts.ts

## Purpose
Converts the entity-translations editor's in-memory drafts into the merge-patch body sent to the API when saving. It keeps the blank-field and removed-tab rules in one pure function.

## Key elements
- `TranslationDrafts` (type): `Record<string, Record<string, string> | null>`. Each key is a locale tag. The value is an object of field values for an open locale, or `null` for a tab marked for removal.
- `toUpdateEntityTranslationsBody(drafts)`: returns an `UpdateEntityTranslationsRequest`, the body for `PATCH /locales/translations/{entityType}/{id}`. It maps each locale as follows:
  - A `null` draft stays `null`.
  - Any other draft becomes `{ fields, origin: TranslationOrigin.human }`.
  - Within `fields`, an empty-string value becomes `null` and other values pass through unchanged.

## Relationships
- `src/modules/locales/domain/enums.ts`: supplies `TranslationOrigin`. Every non-removed locale is stamped with its `human` member.
- `src/modules/locales/domain/index.ts`: a neighbor in the dependency graph, so it likely re-exports this module. The file content doesn't show this.
- `src/modules/locales/views/EntityTranslations.vue`: the editor view, which holds the drafts this function consumes.
- `src/modules/locales/tests/translation-drafts.spec.ts`: tests for this function.
- `@types`: supplies the `UpdateEntityTranslationsRequest` return type.

## Notes
- Blank fields are sent as `null` on purpose. The API reads `null` as "clear this value", and omitting the field would keep the stored value. A cleared description would then silently come back.
- Only the exact empty string `''` is converted to `null`. Whitespace-only values are sent as they are.
- The origin is always `human`, because these drafts come from manual editing.
