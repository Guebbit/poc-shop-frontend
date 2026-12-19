---
source: tests/unit/app/oauth-callback.spec.ts
generated_at: 2026-12-19T12:15:22.235411+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/oauth-callback.spec.ts

## Purpose
Unit tests for `oauthCallbackLocation`, the router helper that builds the location for the OAuth callback page. The backend's redirect carries no locale in its path, so the helper opens the callback in the language the visitor started the login in, if this build supports it, and in the default locale otherwise.

## Key elements
- `other`: a bundled locale that differs from `getDefaultLocale()`, taken from `supportedLanguages`. It lets the tests tell a carried locale apart from the fallback.
- `describe('oauthCallbackLocation')` covers four behaviours:
  - **Carried locale:** `{ locale: other }` gives a location named `OAuthCallback` with `params.locale` set to `other`.
  - **No locale:** `{}` falls back to `getDefaultLocale()`.
  - **Rejected values (`it.each`):** an unsupported tag (`'xx'`), a repeated param (`['it', 'en']`) and markup (`'<script>'`) all fall back to the default locale.
  - **Query handling:** every key other than `locale` (e.g. `error`, `continue`) is passed through in `query`. `locale` itself is removed, so `{ locale: other }` alone gives `query: {}`.

## Relationships
- The file has no graph neighbors.
- It imports `oauthCallbackLocation` from `@/app/router/oauth-callback.ts` (the unit under test) and `getDefaultLocale` and `supportedLanguages` from `@/i18n` (used to compute the expected locales).

## Notes
- Most assertions use `toMatchObject`, so the tests check only the listed fields of the returned location. The final assertion uses `toHaveProperty('query', {})` to require an empty query.
- `other` is found with a non-null assertion (`!`). The tests assume the build bundles at least two locales, and `find` returns `undefined` otherwise.
