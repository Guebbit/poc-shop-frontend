---
source: tests/unit/app/guards/locale-choice.spec.ts
generated_at: 2026-12-14T14:37:59.316068+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/guards/locale-choice.spec.ts

## Purpose
Vitest unit suite for the locale router guard (`src/app/guards/locale-choice.ts`) and the `fetchLanguageApi` function it builds on. The guard runs on every navigation and decides whether to proceed (`true`), load a language first, or redirect to inject or canonicalise a locale. The suite pins the dangerous cases: returning a redirect where `true` is expected causes an infinite navigation loop, and `fetchLanguageApi` must always resolve and never reject.

## Key elements
- **`i18nState`**: mutable object (`supportedLanguages`, `loadedLanguages`, `currentLocale`, `defaultLocale`). It is reset in `beforeEach` and drives the mocked `@/i18n` module, so the tests don't depend on which files exist in `src/locales/`.
- **`vi.mock('@/i18n', ...)`**: spreads the original module, then overrides `supportedLanguages` and `loadedLanguages` (getters), `getCurrentLocale`, `getDefaultLocale`, `changeLanguage` and `updateLocale`.
- **`changeLanguageMock` / `updateLocaleMock`**: spies on the i18n runtime's language switch and message registration.
- **`getLocalesMock` / `getLocaleMessagesMock`**: stand in for the API's locale endpoints. They return schema-validated fixtures built with `contractResponse(schemas.ListLocalesResponse | GetLocaleMessagesResponse, ...)`.
- **`registerLocaleOverrides(...)`**: called with `listLocales` and `getLocaleMessages` adapters over those mocks. The real `withLocaleOverrides` merge therefore still runs, and the mock sits at the network boundary.
- **`routeTo(overrides)`**: builds a minimal `RouteLocationNormalized` stub (name, params, query) with `asStub`.
- **`describe('fetchLanguageApi')`**:
  - An unsupported locale resolves `[locale, {}]` and fetches nothing.
  - A supported locale returns a non-empty bundled dictionary.
  - A locale with no bundled file (`es`) resolves to the overrides alone, with no warning logged.
  - A failed override fetch still resolves, with the bundled half intact.
  - An override wins over the bundled string without dropping sibling keys (deep merge, not assign).
- **`describe('localeChoice')`**:
  - Already loaded and active: returns the literal `true`, with no `changeLanguage` call.
  - Loaded but not active: calls `changeLanguage` only, with no re-download.
  - Supported but unloaded: calls `updateLocale` with the messages, then `changeLanguage`.
  - Unsupported locale: redirects to the default locale, preserving route name, params and query.
  - Supported tag in another casing (`pt-br`): redirects to the canonical spelling (`pt-BR`) rather than the default, with no `changeLanguage` call.
  - Canonical spelling: returns `true`, so the redirect cannot loop.
  - A further case, "redirects when the route carries no locale at all", sets `defaultLocale` to `it`. The rest of the file is not shown here.

## Relationships
- `tests/support/stub.ts`: supplies `asStub`, used to cast the partial route object to `RouteLocationNormalized`.
- `tests/support/unit/orval-fixture-schema.ts`: supplies `contractResponse`, which builds the API response fixtures checked against the `@api/schemas` schemas.

## Notes
- The file starts with a `// requires-module: locales` marker.
- The guard and override modules are loaded with top-level `await import(...)` after `vi.mock` and the mock definitions, so the mocks are in place first.
- The `_locale` and `_messages` parameters on the mock functions are deliberate. Without them `vi.fn` infers a zero-arity signature, and the call sites and `toHaveBeenCalledWith` would not type-check.
- The "supported locale" and "never rejects" tests use the real `src/locales` files (`en`, `it`). `es` is deliberately unbundled. These tests therefore depend on those files existing, while the supported-language list does not.
- `contractResponse` returns `unknown`, so the adapters cast fixtures to `never`.
- `localStorage` is cleared and `vi.useRealTimers()` is run after each test.
- The "no warning" test spies on `logger.warn` (from `@/infrastructure/utils/logger.ts`) to assert that a missing bundled file is not logged as a fault.
