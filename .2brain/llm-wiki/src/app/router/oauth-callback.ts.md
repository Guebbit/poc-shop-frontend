---
source: src/app/router/oauth-callback.ts
source_sha256: b554fc4ee88632c167535be7b7703aeb9c2f3e0cf9e7fb1d20ae4cc6b99e864f
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:53:28.208214+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/router/oauth-callback.ts

## Purpose
Builds the localised router location for the backend's locale-less `/oauth/callback` redirect. Because `NODE_FRONTEND_URL` names only an origin, the backend returns the visitor's language as a `?locale=` query parameter. This file turns that into an `OAuthCallback` route location with a proper `locale` param.

## Key elements
- `oauthCallbackLocation(query: LocationQuery): RouteLocationRaw` is the only export.
  - It splits `locale` out of the incoming query.
  - It uses `locale` as the route's `locale` param only if it is a string and is in `supportedLanguages`. Otherwise it uses `getDefaultLocale()`.
  - It returns `{ name: 'OAuthCallback', params: { locale }, query: rest }`.
  - `rest` is every other query key (e.g. `error`, `mfaRequired`, `continue`), passed through untouched.

## Relationships
- Imports `getDefaultLocale` and `supportedLanguages` from `@/i18n` to validate the carried locale and to supply the fallback.
- Imports the types `LocationQuery` and `RouteLocationRaw` from `vue-router`.
- No other files in the dependency graph are linked to it. The name `OAuthCallback` refers to a route defined elsewhere.

## Notes
- `locale` is stripped from the query, so the callback view never sees it.
- An unsupported, missing, or non-string `locale` (e.g. an array from a repeated query key) silently falls back to the default locale.
