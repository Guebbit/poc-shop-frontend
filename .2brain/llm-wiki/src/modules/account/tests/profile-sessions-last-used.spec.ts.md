---
source: src/modules/account/tests/profile-sessions-last-used.spec.ts
generated_at: 2026-12-19T11:14:42.911673+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-sessions-last-used.spec.ts

## Purpose
Vitest spec for the `ProfileSessions` component. It checks that the sessions panel shows what a visitor needs to choose which device to revoke: the last-used time, when the sign-in began, and (for `cookie`-mode sessions) a device label.

## Key elements
- `SESSION`: fixture `Session` with `current: false`, `createdAt`, `expiration` and `lastUsedAt`, and no `device`.
- `SESSION_WITH_DEVICE`: copy of `SESSION` with `id: 's2'` and `device: 'Firefox on Linux'`. It stands in for a `cookie`-mode session.
- `vi.mock('../stores/sessions.ts')` (`src/modules/account/stores/sessions.ts`): `useAccountSessionsStore` returns a plain object holding both fixtures, plus stubbed `fetchSessions` and `revokeSession`.
- `vi.mock('pinia')`: keeps the real Pinia exports but replaces `storeToRefs` with an identity function. The mocked store is not a real Pinia store, so the real `storeToRefs` could not unwrap it.
- `vi.mock('../stores/auth.ts')` (`src/modules/account/stores/auth.ts`): `useAccountAuthStore` returns a stubbed `logoutEverywhere`.
- `router`: a memory-history router with no routes. The component only needs a router instance.
- Tests in `describe('the sessions list')`. Each one awaits `loadLocale('en')`, then mounts `ProfileSessions` with Pinia, the router, Vuetify and i18n:
  - Finds `[data-test=session-last-used]` and expects its text to contain "Last used".
  - Finds `[data-test="session-started"]` and expects its text to contain "Signed in".
  - Finds all `[data-test="session-device"]` elements and expects their texts to equal `['Firefox on Linux']`. Only the session that has a device renders a label.

## Relationships
- `src/modules/account/components/ProfileSessions.vue`: the component under test. It is mounted and asserted on through its `data-test` hooks. Its sessions and auth stores are mocked.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the mocks and tests. The import uses a relative path with a `.ts` extension.
- The spec also uses `@/i18n` (`i18n`, `loadLocale`), `@/ui/vuetify` and the `Session` type from `@types`.

## Notes
- The mocked store is not reactive, so these tests only cover a read-only render.
- The first and second tests use only the first matching element (`find`). Because the first session has no device, only the device test shows that the label is absent when a session has none.
- The first test uses an unquoted attribute selector (`[data-test=session-last-used]`). The other two quote the value.
