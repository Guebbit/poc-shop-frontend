---
source: src/modules/account/tests/password-change-sessions-refresh.spec.ts
generated_at: 2026-12-19T11:13:05.477797+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/password-change-sessions-refresh.spec.ts

## Purpose
Vitest spec for the `ProfilePasswordChange` form. It checks that a successful password change refetches the device-sessions list. The backend revokes every other session on a live password change, so the panel would otherwise show sessions that no longer exist. It also checks that nothing leaks between people when the signed-in viewer changes while the form is in use.

## Key elements
- `changePassword`, `fetchSessions`: `vi.fn` stubs. They are wired in through `vi.mock` of `src/modules/account/stores/profile.ts` (`useAccountProfileStore`) and `src/modules/account/stores/sessions.ts` (`useAccountSessionsStore`).
- `mountForm()`: mounts `ProfilePasswordChange` attached to `document.body`, with a real Pinia, the app's Vuetify and the app's i18n. Focus assertions need the real DOM.
- `submitValidChange()`: opens the toggle, fills the current, new and confirm fields with `NEW_PASSWORD` (`'Passw0rd!'`), submits, then flushes.
- `flushAll()`: a `setTimeout(0)` tick. The debounced breach check and the submit chain both need it.
- `beforeEach` resets the two stubs. `afterEach` empties `document.body`.
- Describe `a successful password change`:
  - It checks that `changePassword` is called with `('current-password-1', NEW_PASSWORD, NEW_PASSWORD)`.
  - It checks that `fetchSessions` is called once.
- Describe `the person changes while the form is in use`:
  - Fixtures: viewers `A` and `B`, plus the helpers `openAsA()` and `switchToB()`. `switchToB()` calls `useSessionStore().setViewer(B)`.
  - Switching empties and closes the form (`aria-expanded` is `false`).
  - Focus moves to the toggle if it was inside the form, and is left alone otherwise.
  - A's field-level errors (`users-form.password-dont-match`) are not shown when B reopens the form.
  - A's server error is not shown to B (`password-change-error`).
  - A change that A started and that is rejected after the switch (`REAUTH_VIEWER_CHANGED`) shows B nothing. The test controls timing with `Promise.withResolvers`.
  - A change that A started and that resolves after the switch gives B no success toast. `useNotificationsStore().history` stays empty, and `fetchSessions` is not called.

## Relationships
- Mounts `src/modules/account/components/ProfilePasswordChange.vue` and drives it through its `data-test` hooks: `toggle-change-password`, `current-password`, `new-password`, `new-password-confirm` and `password-change-error`.
- Uses `useSessionStore` (from `@/infrastructure/session.ts`) and `useNotificationsStore` (from `@guebbit/vue-toolkit`). It also uses `i18n`, `loadLocale` and `vuetify`.
- `tests/unit/scripts/e2e/cypress-spec-globs.spec.ts` is listed as a graph neighbor, but this file has no visible interaction with it.

## Notes
- A comment says the shared test setup calls `enableAutoUnmount`, so wrappers are unmounted automatically. `afterEach` only cleans up DOM that a case added by hand, such as the extra focus button.
- Tests that depend on translated or error text call `loadLocale('en')` first. The `users-form.password-dont-match` assertion matches the raw key.
- The viewer-change tests use the other-tab `login` broadcast as the scenario. The Profile page stays mounted while the person is swapped.
