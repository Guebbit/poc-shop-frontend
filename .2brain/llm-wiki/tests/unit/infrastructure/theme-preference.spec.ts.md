---
source: tests/unit/infrastructure/theme-preference.spec.ts
generated_at: 2026-12-19T12:22:08.228140+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/theme-preference.spec.ts

## Purpose
Vitest unit tests for the cookie round-trip in `src/infrastructure/theme-preference.ts`. That module persists the user's theme choice through the `@guebbit/js-toolkit` cookie helpers. These tests check that reads and writes behave correctly and that unrecognised cookie values are ignored.

## Key elements
- **`beforeEach` hook**: calls `deleteCookie('themePreference')` from the toolkit. jsdom keeps `document.cookie` for the whole file, not per test, so this resets state between tests. It deliberately avoids a raw `document.cookie` assignment.
- **`cookieJar()`**: helper that parses `document.cookie` into a plain key/value object, so tests can inspect the raw stored value.
- **`describe('readThemePreference')`**:
  - Returns `undefined` when no cookie exists.
  - Returns the value last written by `writeThemePreference('dark')`.
  - Returns `undefined` for an unrecognised cookie value. The test sets `'system'` directly via `setCookie('themePreference', 'system', { path: '/' })`.
- **`describe('writeThemePreference')`**:
  - Persists `'light'` to the `themePreference` cookie.
  - Persists `'dark'`, overwriting an earlier `'light'`.

## Relationships
- Tests `readThemePreference` and `writeThemePreference`, imported through the `@/infrastructure/theme-preference.ts` alias.
- Uses `setCookie` and `deleteCookie` from `@guebbit/js-toolkit`, both for test setup and for cleanup.

## Notes
- `'system'` is Vuetify's third theme state. It is represented by the absence of the cookie and is never written into it. A cookie holding `'system'`, for example from a stale build or a hand edit, is therefore treated as no preference.
- The cookie name is `themePreference`, and the test uses path `/`.
