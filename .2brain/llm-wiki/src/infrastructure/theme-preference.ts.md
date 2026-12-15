---
source: src/infrastructure/theme-preference.ts
generated_at: 2026-12-14T10:01:56.293173+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/theme-preference.ts

## Purpose
Persists the visitor's explicit light/dark theme override in a first-party cookie. It uses `getCookie`/`setCookie` from `@guebbit/js-toolkit`, the same mechanism `analytics-consent.ts` uses for consent, instead of `localStorage` or a new dependency. The boot theme is read once by `src/ui/vuetify/index.ts` before first paint, and the choice is written back by the toggle in `AppNavigation.vue`.

## Key elements
- `ThemePreference` (type): `'light' | 'dark'`. Vuetify's `'system'` state is never stored. It is represented by the absence of the cookie.
- `readThemePreference()`: reads the cookie. Returns `'light'` or `'dark'`, or `undefined` if no cookie exists or its value is anything else.
- `writeThemePreference(theme)`: writes the cookie with these options:
  - lifetime of 365 days
  - `path: '/'`
  - `sameSite: 'Lax'`
  - `secure` only when `location.protocol === 'https:'`
- `COOKIE_NAME` (private): taken from `BROWSER_STORAGE_NAME.themePreference`.
- `COOKIE_DAYS` (private): 365.

## Relationships
- No dependency-graph neighbors are recorded for this file.
- Imports `getCookie` and `setCookie` from the external package `@guebbit/js-toolkit`, and `BROWSER_STORAGE_NAME` (for the cookie name) from `@/infrastructure/browser-storage.ts`. That module is not a recorded graph neighbor.
- Per its doc comments, it is read at boot by `src/ui/vuetify/index.ts` and written by the toggle in `AppNavigation.vue`. It follows the conventions of `analytics-consent.ts` and `session.ts` (the `Secure` handling). None of these is a recorded graph neighbor.

## Notes
- There is no "clear" function. Returning to the system theme means the cookie must be absent, and this module exposes no way to remove it.
- `writeThemePreference` reads `location` directly, so it only works in a browser context.
- Unrecognised cookie values, for example from a build with a different vocabulary, are treated as no preference.
