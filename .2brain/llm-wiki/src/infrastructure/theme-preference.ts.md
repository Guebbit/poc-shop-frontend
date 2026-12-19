---
source: src/infrastructure/theme-preference.ts
source_sha256: 7f5ebd680d53f5abbcd9efa12e3a61ab5f0536e34e14914edecef914a92450d6
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:04:45.998313+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/theme-preference.ts

## Purpose
Persists the visitor's explicit light/dark theme override in a first-party cookie. It uses `getCookie`/`setCookie` from `@guebbit/js-toolkit` rather than `localStorage`. The module doc says the boot theme is picked from it before first paint.

## Key elements
- `ThemePreference` – type `'light' | 'dark'`. `'system'` is never stored. It is represented by the absence of a cookie.
- `readThemePreference()` – returns the stored theme, or `undefined` if no cookie exists or its value isn't exactly `'light'` or `'dark'`.
- `writeThemePreference(theme)` – writes the cookie with a 365-day lifetime, `path: '/'`, `sameSite: 'Lax'`, and `secure` set only when `location.protocol === 'https:'`.
- `COOKIE_NAME` (private) – taken from `BROWSER_STORAGE_NAME.themePreference`.
- `COOKIE_DAYS` (private) – set to `365`.

## Relationships
- Imports `getCookie` and `setCookie` from the external package `@guebbit/js-toolkit`.
- It has no dependency-graph neighbors. The cookie name comes from `BROWSER_STORAGE_NAME`, which the file imports from a browser-storage module.

## Notes
- There is no function to clear the preference. Returning to "system" would need the cookie removed elsewhere, since this file only reads and writes.
- `writeThemePreference` reads `location.protocol`, so it needs a browser environment.
- Unrecognised cookie values, for example from a build with a different vocabulary, are treated as unset.
