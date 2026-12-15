---
source: src/modules/account/composables/use-post-login-redirect.ts
generated_at: 2026-12-14T10:13:42.674078+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/composables/use-post-login-redirect.ts

## Purpose
Composable that decides where a visitor lands once a session exists. It was extracted so both login steps (the plain form and the 2FA challenge) end the same way instead of each working out the destination themselves. It may switch the locale preference as part of the navigation.

## Key elements
- `usePostLoginRedirect()` — the only export. It must be called during component setup, because it uses `useRouter`, `useRoute` and `useI18n`. It returns `{ redirectAfterLogin }`.
- `redirectAfterLogin()` — returns the `router.push` promise, which resolves once navigation settles. It picks the destination in this order:
  1. The `?continue=` query value, if `isSameOriginPath` accepts it. It is pushed as a string so the router keeps the query and hash.
  2. Home in the saved profile's locale. This applies when the profile store's saved `locale` is a string, differs from the current `locale.value`, and is in `supportedLanguages`. The route is built with `routerLinkI18n({ name: 'Home', params: { locale: saved } })`.
  3. Plain `Home` via `routerLinkI18n({ name: 'Home' })`.

## Relationships
- `src/modules/account/stores/profile.ts` — `useAccountProfileStore` supplies the profile's saved `locale` language preference. The store is read at call time, inside `redirectAfterLogin`, not at setup.
- The neighbor views are `src/modules/account/views/Login.vue` and `src/modules/account/views/TwoFactorChallenge.vue` (the two login steps named in the module docblock), `src/modules/account/views/OAuthCallback.vue`, `src/modules/account/views/Signup.vue` and `src/modules/account/views/AccountRestoreChallenge.vue`. They sit next to this composable in the dependency graph, and the file contents do not show how each one uses it.
- `src/modules/account/index.ts` — a neighbor in the graph. The file contents show no direct interaction.

## Notes
- The routing is deliberate and **routing only**. This file never activates the locale. `localeChoice` loads the dictionary (bundle plus any edited overrides) and activates the language from the `:locale` route param. Switching the locale here first would be wrong (see the docblock of `AppLanguageSwitcher.vue`).
- A `?continue=` deep link keeps its own locale and skips the profile-language logic. It is only honored if `isSameOriginPath` passes.
- The saved language wins over the current tab's language, because the visitor's record joins the session at this moment.
- A missing, unsupported or already-active saved locale changes nothing and goes to plain `Home`.
- Outside helpers used: `supportedLanguages` from `@/i18n`, `routerLinkI18n` from `@/i18n/router-link.ts`, and `isSameOriginPath` from `@/infrastructure/utils/same-origin-path.ts`.
