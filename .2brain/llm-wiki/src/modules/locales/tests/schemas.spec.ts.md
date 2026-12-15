---
source: src/modules/locales/tests/schemas.spec.ts
source_sha256: 86ff621560484c6a80b469731010fe9f8a72b7581d65475e404f3014397eaa9f
context_sha256: c2ae9e49bee0ea9624e9067e7c313eee707dfd77ebd7c9404430b34988ac8d33
generated_at: 2026-12-14T11:29:21.170661+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/schemas.spec.ts

## Purpose
Vitest spec for the three Zod schemas in `src/modules/locales/schemas.ts`, which back the locale admin forms. Beyond happy-path parsing, it checks two things: the case rules of the BCP 47 tag pattern, and that every validation message is a thunk, so it resolves in the locale active at parse time and not the one active at import. The second matters because this screen is where the language is switched.

## Key elements
- `validLanguage`: a valid create payload (`pt-BR` / `Portuguese` / `Português`). Tests override one field at a time.
- `describe('localesLanguageSchema')`: the create-form schema.
  - Accepts `en`, `pt-BR`, `zh-Hans`, `es-419`, `sr-Latn-RS`, `pt-br`, `PT-BR`, `Pt-BR` and `fil`.
  - Rejects `p`, `abcd`, `pt_BR`, `pt-`, the empty string, and a region subtag of 33 characters.
  - `direction` defaults to `ltr` and `active` to `true`. Explicit values win over the defaults.
  - Only the two writing directions are accepted (`ttb` is rejected).
  - Empty `name` or `nativeName`, and values over 100 characters, are rejected.
- `describe('localesLanguageEditSchema')`: the edit-form schema.
  - Accepts any `tag`, for example `'not a tag'`.
  - Still requires non-empty `name` and `nativeName`.
  - Keeps the same `direction` and `active` defaults.
- `describe('localesEntrySchema')`: accepts a complete `{ app, key, value }` entry and rejects an empty `app`, `key` or `value`.
- `describe('every message is resolved at parse time')`: parses invalid payloads against `localesLanguageSchema` and `localesEntrySchema`. For each issue it asserts the message is non-empty and does not start with Zod's built-in `Too small`, which is what a missing thunk would leave behind.

## Relationships
- Imports `localesEntrySchema`, `localesLanguageEditSchema` and `localesLanguageSchema` from `../schemas` (`src/modules/locales/schemas.ts`). That is its only dependency, and all three are exercised directly.

## Notes
- The tag tests assert that the schema uses the API contract's own pattern, not a narrower copy. The contract accepts any casing, script and numeric subtags, and three-letter languages, and stores the canonical spelling.
- The edit schema stops validating `tag` because the field is disabled on the edit form and `UpdateLocaleRequest` has no `tag`. `name` and `nativeName` stay required, since relaxing them would only move the failure to a 422.
- `direction` and `active` use `.default()`, not `.optional()`, so an omitted value reaches the API as the contract's fallback, not as `undefined`.
- The thunk test asserts i18n keys, not translated text. The comments say the fallback locale returns the key itself when the vocabulary has no entry for it.
- The `describe` title and its doc comment describe parsing either side of a locale switch and comparing. The test body only checks that messages are non-empty and are not Zod's default text.
