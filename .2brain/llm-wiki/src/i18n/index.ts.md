---
source: src/i18n/index.ts
source_sha256: 09d396d6cbeeee72e135a1f6ca0e67468ad2a40d3f6b53e9c69927e550d8f17a
context_sha256: ba8f06c90142ae8846f2fc122f6dc16b9a55782695b44ad373b651451a5ba7eb
generated_at: 2026-12-14T09:55:25.385025+00:00
model: claude-code:claude-sonnet-5-5
---

# src/i18n/index.ts

## Purpose
Core i18n runtime for the app: it tracks which languages exist, which are loaded, and provides the load/activate/merge pipeline that every locale switch goes through. Bundled dictionaries are code-split per locale. It is intentionally self-contained (no knowledge of modules, Pinia, or the generated API client) so `src/i18n/` can be lifted out into its own package. API-stored overrides are layered on top elsewhere (`src/infrastructure/locale-overrides.ts`, called from `main.ts` and the router guard).

## Key elements
- `bundledLocales`: locale codes discovered from `/src/locales/*.json` via `import.meta.glob`.
- `supportedLanguages`: starts as a copy of `bundledLocales` and is mutated at boot by `mergeRemoteLocales` to add API-offered languages. It is mutable on purpose, because other modules import the binding by value.
- `loadedLanguages`: list of languages already fetched.
- `localeDirections`: language tag → `'ltr' | 'rtl'`, filled from the API manifest. A missing tag is treated as `ltr`. `_changeLanguage` uses it to set `<html dir>`.
- `localeNativeNames`: language tag → its own name (e.g. "Español"), filled from the API manifest. `AppLanguageSwitcher.vue` reads it.
- `i18n`: the app-wide `createI18n` instance, in composition mode (`legacy: false`). Default and fallback locales come from `window.__APP_CONFIG` (`APP_DEFAULT_LOCALE`, `APP_FALLBACK_LOCALE`), then `VITE_APP_*` env vars, then `'en'`. It defines a `customSnakeCase` modifier.
- `translate(key, named?)`: lookup against the active locale outside component setup. The Zod schemas use it inside thunks so messages are resolved at parse time. It does not re-translate errors already on screen.
- `registerLocaleContributors(loadersByLocale)`: installs per-locale loaders for module dictionaries, replacing any previous set. It must be called before the first load, which in the app happens in `main.ts`.
- `onLocaleLoadError(handler)`: installs the callback that hears about a bundled dictionary failing to load. It replaces any previous handler.
- `_loadLocale(i18n, locale)`: if the locale is already loaded, it just activates it. If the locale is supported, it dynamically imports `@/locales/${locale}.json`, runs `_updateLocale` to merge module dictionaries, then runs `_changeLanguage`. On import failure it calls the error handler and falls back to `getDefaultLocale()`. Unsupported locales also fall back to the default.
- `mergeDictionaries(base, extra)`: deep merge via lodash `mergeWith` on a `structuredClone` of `base`, so neither input is mutated. Arrays are replaced whole rather than merged by index.
- `TranslationDictionaries`: message tree type, including string-array leaves.
- Other helpers (`_updateLocale`, `_changeLanguage`, `getDefaultLocale`, `mergeRemoteLocales`, and the function that reads a bundled dictionary without touching the running instance) are referenced in the visible part of the file. Their bodies are not shown here.

## Relationships
- `src/infrastructure/utils/logger.ts`: this file does not import the logger. The `onLocaleLoadError` callback exists because this tier may import nothing outside itself, so the composition root, which owns the logger, installs the handler to report load failures.
- `src/kernel/registry.ts` and `src/modules/notifications/store.ts`: the visible part of this file contains no direct interaction with either. The documented flow is that module locale loaders are passed in by the composition root through `registerLocaleContributors`, because `infrastructure` may not import `@/modules`.
- `src/i18n/language-label.ts` and `src/i18n/router-link.ts`: sibling files in the same package. The visible part of this file does not show how they interact with it.

## Notes
- If `registerLocaleContributors` is skipped, module keys render as their own names.
- `import.meta.glob` and the dynamic import template are annotated for Stryker (mutation testing) because Vite needs static literals there. Don't change them into computed values.
- The runtime config read (`runtimeLocaleValue`) duplicates `@/infrastructure/runtime-config` on purpose, so `src/i18n` stays free of app imports.
- `supportedLanguages` deliberately has no env-var list. The folder says what shipped and the API says what is translated.
- Offline, `localeDirections` and `localeNativeNames` are empty.
