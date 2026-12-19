---
source: src/modules/account/tests/use-post-login-redirect.spec.ts
source_sha256: 47588d8638c6ee60a39cd3617e482de8f5ac26f4946a81c77f028229c0fafd55
context_sha256: 159984057f9844fca37dbd6aaf7afaabc64d951a6c022b5635045f60decf94c8
generated_at: 2026-12-19T11:16:46.754446+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/use-post-login-redirect.spec.ts

## Purpose
Vitest spec for the `usePostLoginRedirect` composable (`src/modules/account/composables/use-post-login-redirect.ts`). It verifies two things. First, `?continue=` is only honoured when it is a single, same-origin path. Anything else falls back to the `Home` route instead of reaching `router.push`. Second, a saved language preference is applied by routing to it with `params.locale`. The composable must never call the i18n `changeLanguage` directly, because `localeChoice` is the one place that loads a locale's dictionary.

## Key elements
- **Module mocks**
  - `vue-router`: `useRoute` returns the mutable `currentRoute`, and `useRouter` returns `{ push }`.
  - `vue-i18n`: `useI18n` returns an active locale of `en`.
  - `@/i18n`: `changeLanguage` is `changeLanguageMock`, and `supportedLanguages` is `['en', 'it']`.
  - `src/i18n/router-link.ts`: `routerLinkI18n` is an identity function.
  - `src/modules/account/stores/profile.ts`: `useAccountProfileStore` returns `profileState`.
- **`push`, `changeLanguageMock`**: `vi.fn` stubs that the tests assert against.
- **`currentRoute`**: holds a `query` that each test sets. It is typed with `asStub`.
- **`profileState`**: a mutable `{ profile?: { locale? } }` used to simulate a signed-in user with a saved locale.
- **`usePostLoginRedirect`**: loaded with a dynamic `await import` after the mocks are registered.
- **`beforeEach`**: clears all mocks and resets `profileState.profile` to `undefined`.

Test cases in `describe('redirectAfterLogin')`:
- A same-origin `/cart` is pushed as-is, and `changeLanguage` is not called.
- A missing `continue` pushes `{ name: 'Home' }`.
- A saved locale `it` pushes `Home` with `params: { locale: 'it' }`, and `changeLanguage` is not called.
- A saved locale equal to the active one (`en`) adds no `locale: 'it'` params.
- A `/it/cart` deep link keeps its own locale over the saved preference.
- Query strings and hashes in `continue` are preserved (`it.each`).
- Dot-segment paths such as `/..//evil.example` and `/%2e%2e//evil.example` fall back to `Home`.
- A repeated `continue` param (an array) falls back to `Home`.
- A protocol-relative `//evil.example` falls back to `Home`.
- A backslash path `/\evil.example` falls back to `Home`.
- An absolute `https://…` URL falls back to `Home`.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to type the mocked route's `query` placeholder as `Record<string, unknown>`.

## Notes
- The mocks must be registered before the composable is imported, which is why the import is a top-level `await import`.
- The language test guards a regression. If the composable activated the language before navigating, the `localeChoice` guard would see no change and never fetch the locale's overrides. The header comment says the guard itself is covered in a separate `locale-choice.spec.ts`, so this file covers only the routing half.
- Every language-related case asserts that `changeLanguage` was not called, in addition to checking the navigation.
- One `eslint-disable` covers the `no-unsafe-assignment` rule, because Vitest types a nested `expect.objectContaining()` as `any`.
