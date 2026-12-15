---
source: src/app/guards/locale-choice.ts
source_sha256: 99252d90991800f2b0caf409efe3bbe79b69f23ac78a317dfa0c23cae0a3508c
context_sha256: 74a5676983be575b10ee0058f51a82714a0455520262107f9cf2813b28aca292
generated_at: 2026-12-14T09:52:27.816580+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/guards/locale-choice.ts

## Purpose
Vue Router guard that keeps the active i18n locale in sync with the `:locale` route param. On first use of a locale it loads the bundled dictionary plus any remote overrides, and it redirects when the param is missing, unsupported, or a supported tag in the wrong casing (`/pt-br/` → `/pt-BR/`). Caches keyed on the active locale (`dependsOn` in the store) need no cleanup on a switch.

## Key elements
- **`localeChoice(to)`** (exported): the guard, meant for `beforeResolve`. It returns a promise of `true` (proceed) or a redirect location.
  - Missing param: redirect to the default locale.
  - Supported tag in other casing: redirect to the canonical spelling.
  - Already loaded: activate it if it isn't current, then proceed.
  - Supported but not loaded: fetch, register via `updateLocale`, activate, then proceed.
  - Anything else: redirect to the default locale.
- **`fetchLanguageApi(locale)`** (exported): builds a locale's dictionary and resolves to `[locale, dictionary]`.
  - Returns an empty dictionary immediately for locales not in `supportedLanguages`.
  - Dynamically imports `@/locales/<locale>.json`, then merges overrides via `withLocaleOverrides`.
  - **Always resolves, never rejects.** A failed import or an unreachable API degrades to an empty dictionary and fallback copy.
- **`canonicalTag` / `supportedSpellingOf`** (internal): case-insensitive matching of a URL segment to a supported language using `Intl.getCanonicalLocales`. A malformed tag is returned as written.
- **`latestRequestedLocale` / `activateIfLatest`** (internal): module-level race protection. A chain only calls `changeLanguage` if its locale is still the most recently requested.
- **`redirectTo(to, locale)`** (internal): the same route name, params and query with `locale` replaced.

## Relationships
- `src/infrastructure/locale-overrides.ts`: provides `withLocaleOverrides(locale, ownMessages)`, which merges the remotely edited strings, per key, over the bundled dictionary.
- `src/infrastructure/utils/logger.ts`: provides the logger used to warn when a bundled dictionary fails to load.

## Notes
- A missing bundled file is not an error for locales outside `bundledLocales`. Their overrides alone become the whole dictionary, falling back per key. The warning is logged only when a bundled locale fails to load.
- `latestRequestedLocale` is set before any async work, so a slower earlier navigation can't activate a language the visitor has already left.
- The Stryker mutation-testing disable comment on the dynamic import is deliberate. Mutating the template to `""` would break Vite's transform for the whole suite.
