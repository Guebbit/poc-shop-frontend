---
source: src/infrastructure/locale-overrides.ts
source_sha256: 972b4b5fab52753e8f7db726b3001a60d5dd7732d4451c0f9f59628463f4203d
context_sha256: 39ed0a416ed7a738f691222673d7d6f7c6efb938e58d41f876715adb9dcc0b9d
generated_at: 2026-12-19T11:03:54.103915+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/locale-overrides.ts

## Purpose
Fetch layer for the runtime half of the app's i18n dictionaries: the language manifest and per-locale overrides edited in the API. Every function resolves to a safe default and never rejects, so the offline-bundled `src/locales/*.json` files stay the floor the app renders from. It lives in the app rather than `@/i18n` because it depends on this app's contract-specific API calls, and `@/i18n` is the extractable tier. With no source registered, it makes no network requests.

## Key elements
- `RemoteLocaleList`: the subset of manifest fields used (`locales` with `tag`, `active`, `source`, `apps`, `direction`, `nativeName`, plus `default` and `fallback`).
- `LocaleOverridesSource`: the two reads a module supplies, `listLocales(timeoutMs)` and `getLocaleMessages(locale, app)`. Modules declare it as `AppModule.localeOverrides`.
- `registerLocaleOverrides(source)`: stores the module-declared source in module state. Passing `undefined` leaves the app on its bundled languages. The composition root calls it before the boot read.
- `localeApp()`: this frontend's app keyspace. It takes `runtimeValue('LOCALE_APP')`, then `VITE_LOCALE_APP`, then falls back to `'demo-fe'`.
- `isDraftLanguage(tag)`: whether the language is offered but switched off, so the caller is previewing it as a draft. It reads a reactive `draftLanguages` set.
- `fetchRemoteLocales()`: resolves to the tags the manifest offers, or `[]`. Direction and native name of each offered language are recorded into `localeDirections` and `localeNativeNames`.
- `fetchLocaleOverrides(locale)`: resolves to the edited overrides for one language in this app's keyspace, or `{}`.
- `mergeRemoteLocales()`: brings `supportedLanguages` in line with the manifest. It adds API-only languages and removes bundled ones the deployment has switched off, but never the default and fallback languages. It refills `draftLanguages` and returns the languages added. It mutates the array in place. The visible source stops before the body.

## Relationships
- `src/infrastructure/utils/logger.ts`: its `logger` reports manifest and override failures as warnings.
- `docs/understand/i18n.md`: referenced for draft-language behavior (draft previews are uncached) and the two kinds of app.
- `src/app/components/use-language-switch.ts`, `src/modules/stock-alerts/components/NotifyMeButton.vue` and `src/modules/locales/tests/languages-list-actions.spec.ts` are graph neighbors. The visible content shows no direct interaction with them.
- Imports from `@/i18n`: `loadBundledDictionary`, `localeDirections`, `localeNativeNames`, `bundledLocales`, `mergeDictionaries`, `supportedLanguages`, `updateLocale` and `TranslationDictionaries`.
- Also imports `runtimeValue` from `@/infrastructure/runtime-config`.
- Per the comments, the `locales` module provides the source, and the app's boot code awaits the manifest read before mount and re-runs `mergeRemoteLocales` when the session changes.

## Notes
- The manifest read is boot-blocking and uses `BOOT_READ_TIMEOUT_MS = 1500`, much shorter than the client's 10s default.
- A 404 is treated as normal and logged nothing. Other errors log a warning and fall back to empty results.
- A row with no `apps` is skipped. A row that is `!active` with source `static` counts as switched off for this caller and is removed. A row that is `!active` with any other source counts as a draft.
- The API's own backend dictionary is deliberately not fetched. It already sends translated text, and merging its keyspace would collide on the top-level `generic`.
- `mergeRemoteLocales` mutates `supportedLanguages` because other modules import it by value, so reassigning the binding would leave them on the old list.
