---
source: src/modules/account/composables/use-post-login-redirect.ts
generated_at: 2026-12-19T11:09:15.619746+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/composables/use-post-login-redirect.ts

## Purpose
Shared composable that decides where a visitor goes once a session exists. It was extracted so both login steps (the plain login form and the 2FA challenge) end the same way instead of each working out the destination themselves. It may switch the locale before navigating.

## Key elements
- `usePostLoginRedirect()`: the only export. It takes no arguments and returns `{ redirectAfterLogin }`. It uses `useRouter`, `useRoute` and `useI18n` (for the current `locale`).
- `redirectAfterLogin()`: returns the promise from `router.push`. It picks a destination in this order:
  1. **`?continue=` target.** It is used only if `isSameOriginPath(route.query.continue)` passes, and it is pushed as a plain string so the router parses its query and hash.
  2. **Saved locale.** It reads `useAccountProfileStore().profile?.locale`. If that value is a string, differs from the current `locale`, and is in `supportedLanguages`, it pushes `Home` with `params: { locale: saved }`.
  3. **Fallback.** It pushes plain `Home`.

  Both `Home` targets are built with `routerLinkI18n`.

## Relationships
- `src/modules/account/stores/profile.ts`: `useAccountProfileStore` supplies the saved profile and its `locale` preference.
- `src/modules/account/views/Login.vue` and `src/modules/account/views/TwoFactorChallenge.vue` are the two login steps the file header names as its callers.
- `src/modules/account/views/AccountRestoreChallenge.vue`, `src/modules/account/views/OAuthCallback.vue`, `src/modules/account/views/Signup.vue` and `src/modules/account/index.ts` are listed as graph neighbors. This file's code does not show how they connect to it.

## Notes
- The composable only routes. It does not activate the language. `localeChoice` loads the dictionary and activates the locale from the `:locale` route param it navigates to. The code comments point to `AppLanguageSwitcher.vue` for why activating the locale here first would be wrong.
- A valid `?continue=` deep link keeps the locale of the page it names, so the saved profile locale is not applied to it.
- The saved profile locale takes precedence over the current tab's locale. A missing or unsupported saved locale changes nothing.
- The profile store is read when `redirectAfterLogin` is called, not when the composable is set up.
- Imports from outside the neighbor set: `supportedLanguages` from `@/i18n` (locale validation), `routerLinkI18n` from `@/i18n/router-link.ts` (locale-aware route building) and `isSameOriginPath` from `@/infrastructure/utils/same-origin-path.ts` (guards the `?continue=` target).
