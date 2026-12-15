---
source: tests/unit/infrastructure/theme-preference.spec.ts
generated_at: 2026-12-14T14:49:35.239165+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/theme-preference.spec.ts

## Purpose
Vitest unit tests for `src/infrastructure/theme-preference.ts`, which persists the user's theme choice in a cookie. The tests cover the cookie round-trip, which uses the same `@guebbit/js-toolkit` mechanism as `analytics-consent.ts`.

## Key elements
- **`beforeEach`**: calls `deleteCookie('themePreference')` from the toolkit. jsdom keeps `document.cookie` for the whole file rather than per test, so this resets it. It uses the toolkit function, as production code does, instead of assigning to `document.cookie` directly.
- **`cookieJar()`**: helper that parses `document.cookie` into a plain `{ name: value }` object.
- **`describe('readThemePreference')`**:
  - returns `undefined` when no cookie exists.
  - returns the last written theme (`'dark'` after writing `'dark'`).
  - returns `undefined` for an unrecognised value. The test seeds `'system'` through `setCookie('themePreference', 'system', { path: '/' })`.
- **`describe('writeThemePreference')`**:
  - writing `'light'` stores `light` in the `themePreference` cookie.
  - writing `'dark'` after `'light'` overwrites it with `dark`.

## Relationships
- Imports `readThemePreference` and `writeThemePreference` from the module under test, imported through the `@/infrastructure/theme-preference.ts` alias.
- Imports `setCookie` and `deleteCookie` from `@guebbit/js-toolkit` to seed and clear cookies.
- No graph neighbors are listed.

## Notes
- The cookie name is `themePreference`.
- `'system'` is Vuetify's third theme state. It is represented by the absence of the cookie, never as a stored value. A cookie holding `'system'`, for example from a stale build or a hand edit, is treated the same as no cookie.
- The tests need a DOM environment (jsdom) because they use `document.cookie`.
