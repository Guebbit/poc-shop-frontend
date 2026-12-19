---
source: src/app/guards/locale-choice.ts
generated_at: 2026-12-19T10:59:19.155979+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/guards/locale-choice.ts

## Purpose
Router guard that keeps the active i18n locale in sync with the `:locale` route param. On first use of a locale it loads the bundled dictionary plus any remote overrides. It redirects when the param is missing, unsupported, or a supported tag in the wrong casing (`/pt-br/` goes to `/pt-BR/`). Caches that hold server text are keyed on the active locale (`dependsOn` in the store), so a switch here needs no cleanup of its own.

## Key elements
- **`localeChoice(to)`** (exported): the guard, registered on `beforeResolve`. It returns a `Promise<true | RouteLocationRaw>`. `true` lets the navigation proceed, and a route location redirects. Its flow:
  1. If the locale param is missing, redirect to the default locale.
  2. If the param is a supported tag in another casing, redirect to the canonical spelling.
  3. Record the locale as the latest requested.
  4. If the locale is already loaded, activate it when it isn't current, then proceed.
  5. If it is supported but not loaded, fetch it, call `updateLocale`, activate it, then proceed.
  6. Otherwise redirect to the default locale.
- **`fetchLanguageApi(locale)`** (exported): builds a `[locale, dictionary]` tuple. It returns an empty dictionary straight away for unsupported locales. Otherwise it dynamically imports `@/locales/${locale}.json` and merges overrides via `withLocaleOverrides`. It always resolves and never rejects.
- **`canonicalTag(tag)`**: canonicalizes a tag with `Intl.getCanonicalLocales`. It returns the tag unchanged if that throws on a malformed tag.
- **`supportedSpellingOf(tag)`**: finds the entry in `supportedLanguages` that matches the tag case-insensitively, by comparing canonical forms.
- **`latestRequestedLocale`** (module-level variable) and **`activateIfLatest(locale)`**: guard against races between concurrent navigations. A chain calls `changeLanguage` only if its locale is still the last one requested.
- **`redirectTo(to, locale)`**: builds a redirect to the same route name, params and query with a different `locale` param.

## Relationships
- **`src/infrastructure/utils/logger.ts`**: `fetchLanguageApi` imports `logger` from it and calls `logger.warn` when a locale listed in `bundledLocales` fails to import.

## Notes
- A failed import is only logged if the locale is in `bundledLocales`. A locale with no bundled file silently becomes overrides-only, which is intended behavior and not an error.
- `fetchLanguageApi` never rejects, because its callers have no `.catch`. A failed load therefore degrades to empty or fallback copy instead of blocking navigation.
- A superseded navigation chain still resolves `true`. It simply skips `changeLanguage`.
- The `canonicalTag` try/catch carries an ESLint disable (`no-restricted-syntax`) because `Intl.getCanonicalLocales` has no non-throwing form.
- The dynamic import line carries a Stryker mutation-testing disable. Mutating the template string to `""` would break Vite's transform for the whole module.
