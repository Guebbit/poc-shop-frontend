---
source: src/app/components/use-language-switch.ts
source_sha256: bd2420b62957240b4b5b333912d15ff95086a601646597fee4375f50874659b5
context_sha256: cc01e6a5337dd69760a47985b34b12f9319a5c8a5e64e6e445b63f66ec3c7345
generated_at: 2026-12-14T09:51:19.948554+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/use-language-switch.ts

## Purpose
A Vue composable that backs the app's language selection. It supplies the list of languages, the active locale, each choice's label, and a `switchLanguage` action. Both the language menu in the bar and the language entries in the phone drawer use it.

## Key elements
- `useLanguageSwitch()`: call from `setup`. Returns `{ languages, locale, choiceLabel, isDraft, switchLanguage }`.
- `languages`: re-exports `supportedLanguages` from `@/i18n`.
- `locale`: the reactive active locale from `useI18n()`.
- `switchLanguage(newLocale)`: calls `router.replace` on the current route with `params.locale` set to the new code. The existing params and query are kept. If navigation fails, it falls back to `router.push('/')`. It returns that promise.
- `choiceLabel(choice)`: calls `languageLabel` with the active locale and `t`/`te` wrappers, to name a choice in the active language.
- `isDraft`: re-exports `isDraftLanguage`.

## Relationships
- `src/infrastructure/locale-overrides.ts`: provides `isDraftLanguage`. It is used to skip persisting draft languages, and it is also exposed as `isDraft`.
- `tests/cross-cutting/module-map.spec.ts`: no interaction is visible in this file.

## Notes
- **Routing only.** The composable deliberately never activates the locale itself. According to the source comments, `localeChoice` handles loading the dictionary, activating the language and clearing locale-sensitive caches, all from the `:locale` route param. The guard detects a switch by comparing that param with the already-active locale. Switching early would make every switch look like a no-op and leave stale cached content, such as product titles in the old language.
- **Persistence is fire-and-forget.** For non-draft languages, `sessionCredential()?.persistLocale?.(newLocale)` is called with `void` and not awaited. The page switches before the account endpoint responds, and a failed save does not undo the switch. The composable does not know whether anyone is signed in or whether the build has a session module.
- **Drafts are session-only.** A draft language is previewed but never saved as the account's language, since mail and the next sign-in would follow it.
- `te` is called as `i18n.te(...)` on the instance so it stays bound.
