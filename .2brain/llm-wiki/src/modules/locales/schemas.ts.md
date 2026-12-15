---
source: src/modules/locales/schemas.ts
source_sha256: 24b4a19aa74304be6205fcdbaf9d1d759afee8195eb687981feb144f26b8113f
context_sha256: 2dc1adfedfc039515880f59058d3b78fb9254a2dedf98dd506b847f4bdb3ad3a
generated_at: 2026-12-14T11:25:30.426093+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/schemas.ts

## Purpose
Zod validation schemas for the locale admin's two forms (language and entry). Error messages are thunks that call `translate(...)` at parse time, so they follow the active locale. They don't freeze into whichever locale was active when the schema was created. This matters most on the screen where a visitor switches language.

## Key elements
- **`localesLanguageSchema`**: schema for the language form in the **create** case.
  - `tag` is required and limited by the API contract's own `createLocaleBodyTagMax` and `createLocaleBodyTagRegExp`. These accept subtags such as `zh-Hans` and `en-GB-oed`. Too-long and malformed values share the `locale-form.tag-invalid` message.
  - `name` and `nativeName` are required and have max lengths taken from the API schemas.
  - `direction` is `z.enum(LocaleDirection)` and defaults to `LocaleDirection.ltr`.
  - `active` is a boolean and defaults to `true`. It only sets the initial state.
- **`localesLanguageEditSchema`**: `localesLanguageSchema.extend({ tag: z.string() })`. It is used on edit, where the tag is shown disabled, so any string is accepted. `name` and `nativeName` stay required.
- **`localesEntrySchema`**: schema for the add-entry form. `app`, `key` and `value` are all `z.string().min(1)` with `entry-form.*-required` messages.

## Relationships
- `@/i18n` supplies `translate`, which every error message calls lazily.
- `@api/schemas` supplies the length and regex constants (`createLocaleBody*`). `@api` supplies the `LocaleDirection` enum.
- `LanguageFormDialog.vue` consumes the language schemas. Per the doc comments, it swaps in the edit schema when editing.
- `EntryFormDialog.vue` consumes `localesEntrySchema`.
- `src/modules/locales/tests/schemas.spec.ts` covers these schemas.

## Notes
- The edit schema is a separate schema, not a conditionally optional `tag` field. This keeps `tag` required where it is actually written (create).
- `direction` and `active` use `.default()` rather than `.optional()`. A missing value then resolves to the contract's fallback instead of reaching the API as `undefined`.
- `name` and `nativeName` stay required on edit even though `UpdateLocaleRequest` lists no required fields. The form sends every field on every save, so relaxing them would only move the rejection to a 422.
- The entry schema is for adding only. A stored entry's key is immutable, and its value is edited inline in the table. The API rejects an unknown `app` id with a 422.
