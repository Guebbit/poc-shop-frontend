---
source: tests/unit/app/guards/locale-choice.spec.ts
source_sha256: d2fee6a32abf9056777fd820a2ef5e55f21bbab2632802f37fcb5b3982570d99
context_sha256: d0d68ae92c570d7275295832451cb2a69a8ca323ca0c42f22d88ea12baf30ddd
generated_at: 2026-12-19T12:14:40.182620+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/guards/locale-choice.spec.ts

## Purpose
Vitest unit suite for the locale router guard in `src/app/guards/locale-choice.ts`. It covers `localeChoice`, which on each navigation proceeds, loads a language, or redirects to inject or canonicalize a locale. It also covers `fetchLanguageApi`, the simulated server call that loads a locale's dictionary. The file is marked `// requires-module: locales`. Its main concerns are preventing infinite redirect loops and the contract that `fetchLanguageApi` always resolves and never rejects.

## Key elements
- **`i18nState`**: a mutable object holding `supportedLanguages`, `loadedLanguages`, `currentLocale` and `defaultLocale`. Tests change it to control the mocked i18n module. `beforeEach` resets it to supported `['en','it','es']`, nothing loaded, and `en` as current and default.
- **`vi.mock('@/i18n')`**: keeps the original module and overrides the supported and loaded language getters, `getCurrentLocale`, `getDefaultLocale`, `changeLanguage` and `updateLocale`. The last two delegate to `changeLanguageMock` and `updateLocaleMock`. This keeps the suite independent of which files exist in `src/locales/`.
- **`getLocalesMock` / `getLocaleMessagesMock`**: stand in for the API's locale endpoints. They return schema-checked fixtures built with `contractResponse` from `schemas.ListLocalesResponse` and `schemas.GetLocaleMessagesResponse`. The default messages are `{ greeting: 'from-the-database' }`.
- **`registerLocaleOverrides(...)`**: registers those mocks as the override source. They are mocked at the network boundary, so the real `withLocaleOverrides` merge still runs.
- **`routeTo(overrides)`**: builds a minimal route stub with `asStub<RouteLocationNormalized>`. The guard only reads name, params and query.
- **`describe('fetchLanguageApi')`**:
  - An unsupported locale resolves `['kl', {}]` and nothing is fetched.
  - A supported locale (`en`) returns a non-empty bundled dictionary.
  - A locale with no bundled file (`es`) resolves to the overrides alone, with no `logger.warn`.
  - A failed override fetch still resolves with the bundled dictionary.
  - An override replaces one key without dropping its sibling keys (a deep merge, not an assign).
- **`describe('localeChoice')`**:
  - A locale that is already loaded and active returns the literal `true` and does not call `changeLanguage`.
  - A loaded locale that is not the current one calls `changeLanguage` and does not call `updateLocale`.
  - A supported but unloaded locale calls `updateLocale` and then `changeLanguage`.
  - An unsupported locale redirects to the default locale and keeps the route name, other params and query.
  - A supported locale in the wrong casing (`pt-br`) redirects to the canonical `pt-BR`, not to the default, and does not call `changeLanguage`.
  - The canonical spelling returns `true`, so the redirect cannot loop.
  - A route with no locale also redirects to the default (a further case, `redirects when the route carries no locale at all`, begins with `defaultLocale = 'it'`; the rest of that test and any later tests are not shown).

## Relationships
- `tests/support/stub.ts`: supplies `asStub`, which types the partial route objects as `RouteLocationNormalized`.
- `tests/support/unit/orval-fixture-schema.ts`: supplies `contractResponse`, which checks mock API responses against the generated `@api/schemas` Orval schemas. It returns `unknown`, so the file casts the results where it needs types.
- The file also exercises `@/app/guards/locale-choice` and `@/infrastructure/locale-overrides` (`registerLocaleOverrides`). It spies on `@/infrastructure/utils/logger`.

## Notes
- The guard and override modules are loaded with top-level `await import(...)` after `vi.mock` and the mock definitions, so the mocks are in place first.
- Assertions on the guard's return value use `toBe(true)` on purpose. A redirect object is also truthy, and returning one in that case causes a navigation loop.
- Some tests rely on real files in `src/locales/`. `en` and `it` must exist and have content, and `es` must have no bundled JSON. The `it` tests also need a `navigation` namespace with several keys, including `error-already-logged`.
- `beforeEach` runs `vi.clearAllMocks()` and `localStorage.clear()`. `afterEach` restores real timers.
- The mock functions declare unused parameters so that `toHaveBeenCalledWith` type-checks.
