---
source: tests/unit/app/oauth-callback.spec.ts
generated_at: 2026-12-14T14:39:23.242180+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/oauth-callback.spec.ts

## Purpose
Vitest unit tests for `oauthCallbackLocation`, which builds the router location for the OAuth callback page. The backend's redirect carries no locale in the path, so the function picks one from a `locale` query param: the visitor's login language if this build supports it, otherwise the default locale.

## Key elements
- `other`: the first entry in `supportedLanguages` that differs from `getDefaultLocale()`. It lets the tests tell a carried locale apart from the default. It is non-null asserted, so the suite assumes at least two bundled locales.
- `describe('oauthCallbackLocation')` contains four groups of tests:
  - **Carried locale:** `{ locale: other }` produces a location named `OAuthCallback` with `params.locale` set to `other`.
  - **No locale:** `{}` falls back to `getDefaultLocale()`.
  - **Invalid locale (`it.each`):** an unsupported tag (`'xx'`), a repeated param (`['it', 'en']`) and markup (`'<script>'`) are all ignored, and the default locale is used.
  - **Query handling:** every key other than `locale` (e.g. `error`, `continue`) passes through to `query`, and `locale` is removed. With only `locale` supplied, `query` is exactly `{}`.

## Relationships
- The dependency graph lists no neighbors for this file.
- Imports `oauthCallbackLocation` from `@/app/router/oauth-callback.ts`, the unit under test.
- Imports `getDefaultLocale` and `supportedLanguages` from `@/i18n` to compute the expected values and the `other` locale.

## Notes
- Assertions use `toMatchObject`, so extra properties on the returned location are not checked. The only exact match is `query` being `{}` in the last test.
- Expected locales come from the i18n module rather than hard-coded tags, so the tests follow whatever locales the build bundles.
