---
source: src/modules/account/tests/confirm-once.spec.ts
source_sha256: cacc792ac227bc40c2f0874fcb982e09e78d85b769504bae649b5d61d229704a
context_sha256: 6ab6c2d5a05788f0dc40cab286cceb95d5740600c9af4833fd5b62ab039c5110
generated_at: 2026-12-14T10:19:40.990560+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/confirm-once.spec.ts

## Purpose
A Vitest spec checking that account panels which ask for confirmation before writing are protected against double presses. If a control is clicked twice in the same tick, before the first confirmation answer arrives, the dialog must be asked only once and the write must happen only once.

## Key elements
- `router`: a `vue-router` instance with a memory history and no routes. The panels only need a router instance to navigate with.
- `beforeEach`: sets a fresh active Pinia and loads the `en` locale via `loadLocale`.
- `pressTwice(button)`: spies on `useDialogStore().confirm` with the resolved value `true` ("yes"). It fires two `click` triggers at once, awaits `flushPromises()`, and returns the `confirm` spy so callers can count dialog requests.
- Test "requests the account deletion once": mounts `ProfileDeleteAccount`, mocks `requestAccountDelete` on the profile store, presses its `button` twice, and expects both `confirm` and `requestAccountDelete` to be called exactly once.
- Test "logs out everywhere once": mounts `ProfileSessions` with `fetchSessions` mocked to return `[]`. It mocks `logoutEverywhere` on the auth store, presses `[data-test=sessions-logout-everywhere]` twice, and expects `confirm` and `logoutEverywhere` to be called exactly once each.

## Relationships
- `src/modules/account/components/ProfileDeleteAccount.vue` and `src/modules/account/components/ProfileSessions.vue` are the components under test. Both are mounted with the router, Vuetify and i18n plugins.
- `src/modules/account/stores/profile.ts` (`useAccountProfileStore`, `requestAccountDelete`), `src/modules/account/stores/auth.ts` (`useAccountAuthStore`, `logoutEverywhere`) and `src/modules/account/stores/sessions.ts` (`useAccountSessionsStore`, `fetchSessions`) are the stores whose actions are spied on and mocked, so no real writes happen.
- `tests/support/unit/wire-modules.ts` provides `wireModulesIntoCore()`, which is called once at module load, before the router is created and before any test runs.
- The file also imports `useDialogStore`, `i18n`, `loadLocale` and `vuetify` from core modules outside the neighbor list.

## Notes
- The write actions are mocked, so the tests verify call counts only, not the real store behavior.
- The `ProfileSessions` test uses a `data-test` selector, while the delete test uses the first `button` in the component.
