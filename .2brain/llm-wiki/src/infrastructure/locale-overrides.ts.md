---
source: src/infrastructure/locale-overrides.ts
source_sha256: 972b4b5fab52753e8f7db726b3001a60d5dd7732d4451c0f9f59628463f4203d
context_sha256: a3c93446588f23d85d3064ef1e10dd1032bf35661e5d766c4fe09193c50a133f
generated_at: 2026-12-14T10:00:28.189973+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/locale-overrides.ts

## Purpose
Fetch layer for the runtime half of the app's dictionaries: the language manifest and per-locale message overrides from the API. Every function resolves to a safe default and never rejects, so the bundled `src/locales/*.json` files remain the offline floor the app renders from. It lives in the app, not in the extractable `@/i18n` tier, because the reads are contract-specific (they go through a source registered by the `locales` module). With no source registered, nothing hits the network.

## Key elements
- `RemoteLocaleList`: shape of the manifest response (`locales` rows with `tag`, `active`, `source`, `apps`, `direction`, `nativeName`, plus `default` and `fallback`).
- `LocaleOverridesSource`: the two reads a module supplies, `listLocales(timeoutMs)` and `getLocaleMessages(locale, app)`. Declared by modules as `AppModule.localeOverrides`.
- `registerLocaleOverrides(source)`: stores the module-level source (or `undefined`). Called by the composition root before the boot read, and by unit wiring.
- `localeApp()`: this frontend's app keyspace, from `runtimeValue('LOCALE_APP')`, then `VITE_LOCALE_APP`, then `'demo-fe'`.
- `isDraftLanguage(tag)`: whether a language is offered but switched off, i.e. previewed as a draft. Backed by a reactive `draftLanguages` set.
- `fetchRemoteLocales()`: resolves to the tags the API offers, or `[]`.
- `fetchLocaleOverrides(locale)`: resolves to the edited overrides for one language and this app, or `{}`. A 404 is treated as "nothing edited" and not logged; other errors are logged with `logger.warn`.
- `mergeRemoteLocales()`: syncs `supportedLanguages` with the manifest by adding offered languages and removing switched-off bundled ones. Resolves to the added languages. The visible part of the file ends partway through this function.
- Internal: `readRemoteLocales` parses the manifest into `offered`, `switchedOff`, `drafts` and `keep`, using `BOOT_READ_TIMEOUT_MS = 1500` and the `NO_REMOTE_LOCALES` fallback.

## Relationships
- Imports `loadBundledDictionary`, `localeDirections`, `localeNativeNames`, `bundledLocales`, `mergeDictionaries`, `supportedLanguages`, `updateLocale` and the `TranslationDictionaries` type from `@/i18n`. It writes direction and native-name data into `localeDirections` and `localeNativeNames`, and mutates `supportedLanguages`.
- `src/infrastructure/utils/logger.ts`: provides `logger`, used to warn on non-404 failures.
- `src/app/guards/locale-choice.ts`: per the doc comments, the locale guard redirects an address in a switched-off language to the default once it leaves `supportedLanguages`.
- `src/app/components/use-language-switch.ts`: the language switcher is described as the consumer of the offered languages. The neighbor's exact use of this file is not visible here.
- `src/modules/locales/tests/languages-list-actions.spec.ts` and `src/modules/stock-alerts/components/NotifyMeButton.vue`: related in the graph, but the visible content shows no direct interaction.

## Notes
- The manifest differs per caller. A language is switched off for a caller if `!active && source === 'static'`. Callers who may preview drafts get `both` or `dynamic` sources, so those languages are offered and counted as drafts.
- `main.ts` re-runs `mergeRemoteLocales` whenever the session changes. It awaits the manifest read at boot, hence the short 1.5s timeout.
- `supportedLanguages` is mutated in place, not reassigned, because it is imported by value in many places.
- The default and fallback languages (`keep`) are never removed, so redirects always have a target.
- The API's own backend dictionary is deliberately not fetched here. Both sides declare a top-level `generic`, so merging them would conflate the keyspaces.
- 404 is the normal state of an older backend, so it is handled quietly.
