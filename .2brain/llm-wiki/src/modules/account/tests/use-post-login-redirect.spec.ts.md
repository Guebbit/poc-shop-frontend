---
source: src/modules/account/tests/use-post-login-redirect.spec.ts
generated_at: 2026-12-14T10:33:52.147288+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/use-post-login-redirect.spec.ts

## Purpose
Vitest spec for the `usePostLoginRedirect` composable (`src/modules/account/composables/use-post-login-redirect.ts`). It checks that `redirectAfterLogin()` only follows a single, same-origin `?continue=` path (guarding against open redirects). It also checks that a saved language preference is applied by routing with `params.locale`, never by calling `changeLanguage` directly.

## Key elements
- **Mocks (`vi.mock`)**
  - `vue-router`: `useRoute` returns the mutable `currentRoute`, and `useRouter` returns `{ push }`.
  - `vue-i18n`: the active locale is `'en'`.
  - `@/i18n`: `changeLanguage` is `changeLanguageMock`, and `supportedLanguages` is `['en', 'it']`.
  - `src/i18n/router-link.ts` (imported as `@/i18n/router-link.ts`): `routerLinkI18n` is an identity function.
  - `src/modules/account/stores/profile.ts` (imported as `../stores/profile.ts`): `useAccountProfileStore` returns `profileState`.
- **`push`, `changeLanguageMock`**: `vi.fn` stubs. The tests assert on `push` calls, and assert `changeLanguageMock` is never called.
- **`currentRoute`**: holds a `query` that each test sets. It is typed with `asStub`.
- **`profileState`**: a mutable `{ profile?: { locale?: string } }` used to simulate a signed-in profile with a saved locale.
- **`usePostLoginRedirect`**: loaded with a dynamic `await import(...)` after the mocks are registered.
- **`describe('redirectAfterLogin')` cases**
  - A same-origin `continue` path is pushed as-is.
  - Query strings and hashes are preserved (`it.each`).
  - A `continue` deep link keeps its own locale over the saved preference.
  - Without `continue`, it falls back to `{ name: 'Home' }`.
  - With a saved locale `it`, it pushes Home with `params: { locale: 'it' }`.
  - With a saved locale equal to the active one, no `locale: 'it'` params are pushed.
  - These inputs all fall back to Home:
    - dot-segment paths (`/..//evil.example`, `/%2e%2e//evil.example`, `/a/../..//evil.example`)
    - an array (repeated param)
    - `//evil.example`
    - `/\evil.example`
    - an absolute `https://` URL

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to type the stubbed route query.

## Notes
- The mocks must be registered before the composable is imported, so the import is a top-level `await import`.
- The header comment names `localeChoice` as the one place that loads a locale's dictionary, and says its guard is covered by a separate spec. This file only covers the routing half.
- The regression behind the locale tests: activating the language before navigating made the `localeChoice` guard see no change, so it never fetched the locale's overrides.
- `beforeEach` calls `vi.clearAllMocks()` and resets `profileState.profile` to `undefined`.
