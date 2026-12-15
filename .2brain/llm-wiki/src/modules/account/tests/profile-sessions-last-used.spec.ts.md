---
source: src/modules/account/tests/profile-sessions-last-used.spec.ts
generated_at: 2026-12-14T10:28:40.078097+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-sessions-last-used.spec.ts

## Purpose
Vitest unit spec for the `ProfileSessions` component. It checks that the sessions panel shows what a visitor needs to choose which device to revoke: the last-used time, the sign-in time, and (for `cookie`-mode sessions) the device label.

## Key elements
- `SESSION`: a non-current session fixture with `createdAt`, `expiration` and `lastUsedAt`, and no `device`.
- `SESSION_WITH_DEVICE`: the same session with id `s2` and `device: 'Firefox on Linux'`.
- `vi.mock('../stores/sessions.ts')` (`src/modules/account/stores/sessions.ts`): replaces `useAccountSessionsStore` with a plain object. It holds both fixtures plus stubbed `fetchSessions` and `revokeSession`.
- `vi.mock('pinia')`: keeps the real Pinia exports but makes `storeToRefs` an identity function, because the mocked store is not a real Pinia store.
- `vi.mock('../stores/auth.ts')` (`src/modules/account/stores/auth.ts`): stubs `useAccountAuthStore` with a `logoutEverywhere` mock.
- `router`: a memory-history router with no routes, created only so the component has a router instance.
- Tests in `describe('the sessions list')`:
  - Renders the last-used time: `[data-test=session-last-used]` contains "Last used".
  - Renders the sign-in time: `[data-test="session-started"]` contains "Signed in".
  - Device label: `[data-test="session-device"]` appears only for the session with a device, so the texts equal `['Firefox on Linux']`.

## Relationships
- Mounts `src/modules/account/components/ProfileSessions.vue` with the Pinia, router, Vuetify and i18n plugins. The assertions rely on its `data-test` attributes and on the English "Last used" and "Signed in" strings.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at import time, before the mocks and tests run. The file does not show what that helper does.
- Uses `i18n` and `loadLocale` from `@/i18n` (the tests load `'en'`), `vuetify` from `@/ui/vuetify`, and the `Session` type from `@types`.

## Notes
- The tests only check that the text appears. They do not check the formatted time values.
- Each test mounts a fresh wrapper with a new `createPinia()`. The Pinia instance is not really used, since both stores are mocked.
- The `data-test` selector is written without quotes in the first test and with quotes in the others. Both forms work.
- `wrapper.find(...)` in the first two tests only looks at the first matching element, so the assertions do not cover every session row.
