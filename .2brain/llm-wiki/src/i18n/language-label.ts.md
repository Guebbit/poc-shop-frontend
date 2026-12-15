---
source: src/i18n/language-label.ts
source_sha256: 152db50df8a858da1eeae2989c7a715ee2cda08ad079265c76c0dfe484b2bc6c
context_sha256: a8bb1b68b394edbeff9cfbac118b8d71f006f07f280b3e5072806ec4c091410e
generated_at: 2026-12-14T09:55:34.379757+00:00
model: claude-code:claude-sonnet-5-5
---

# src/i18n/language-label.ts

## Purpose
Provides a plain function that produces the display name for a language in a picker option. It was factored out of `AppLanguageSwitcher.vue` so the logic is a function rather than a component that has to be mounted.

## Key elements
- **`Translator`** (interface): minimal `{ t(key): string; te(key): boolean }` shape. A caller passes its own `useI18n()` result straight through, so this file never imports vue-i18n.
- **`languageLabel(code, viewingLocale, translator)`**: returns the label for a locale tag such as `es`. It tries these sources in order:
  1. The app's own translation `generic.<code>`, if `translator.te` says it exists (e.g. "italiano" while reading English).
  2. `localeNativeNames[code]`, the language's name for itself (e.g. "Español").
  3. `Intl.DisplayNames([viewingLocale], { type: 'language' }).of(code)`, best-effort and in the current viewing language.
  4. The bare `code`, if the `Intl.DisplayNames` call throws or returns nothing.

## Relationships
- Imports `localeNativeNames` from `src/i18n/index.ts` (the manifest of native language names). It is the second fallback.

## Notes
- The `generic.<code>` and `localeNativeNames` steps cover languages the API added at runtime that this build has no translation for.
- It never returns the raw dictionary key. `te` is checked before `t` is called.
- The `try/catch` around `Intl.DisplayNames` is deliberate. It throws for malformed BCP-47 tags or unsupported engines, and there is no non-throwing pre-check. An ESLint `no-restricted-syntax` rule is disabled on that line with an explanatory comment.
- The module doc names `AppLanguageSwitcher.vue` as the origin of the logic. This file does not import it.
