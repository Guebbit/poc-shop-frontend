---
source: src/modules/account/tests/password-change-sessions-refresh.spec.ts
generated_at: 2026-12-14T10:25:28.745231+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/password-change-sessions-refresh.spec.ts

## Purpose
Vitest spec for the `ProfilePasswordChange` form. It checks that a successful password change refetches the device-sessions list. The backend's `postPasswordChange` revokes all other sessions, so the panel would otherwise show sessions that no longer exist. It also checks that the form resets and stays quiet when the signed-in person changes mid-use.

## Key elements
- `changePassword` / `fetchSessions`: `vi.fn` stubs for the profile store's `changePassword` action and the sessions store's `fetchSessions`. Both are reset in `beforeEach`; `changePassword` defaults to resolving.
- `vi.mock(...)`: replaces the account module's `stores/profile.ts` (`useAccountProfileStore`) and `stores/sessions.ts` (`useAccountSessionsStore`) with those stubs.
- `mountForm()`: mounts the component attached to `document.body`, with a real Pinia plus the app's Vuetify and i18n. Focus is therefore real.
- `submitValidChange()`: toggles the form open, fills the current, new and confirm password fields, submits, and flushes.
- `flushAll()`: waits one `setTimeout(0)` tick. This covers the debounced breach check and the submit chain.
- `describe('a successful password change')`: asserts `changePassword` was called with the current password and the new password twice, and that `fetchSessions` was called once.
- `describe('the person changes while the form is in use')`: uses viewers `A` and `B`, with helpers `openAsA()` and `switchToB()` (calls `useSessionStore().setViewer`). Its cases check that a viewer change:
  - empties the input and sets the toggle's `aria-expanded` to `false`;
  - moves focus to the toggle only if focus was inside the form, and otherwise leaves it alone;
  - clears A's field errors (the password-mismatch message) and A's server error, so B doesn't see them on opening the form;
  - suppresses the error when A's pending change is rejected with `REAUTH_VIEWER_CHANGED` after the switch;
  - produces no success notification (`useNotificationsStore().history` stays empty) and no `fetchSessions` call when A's change resolves after the switch.

## Relationships
- Mounts `src/modules/account/components/ProfilePasswordChange.vue` and finds its elements through `data-test` attributes (`toggle-change-password`, `current-password`, `new-password`, `new-password-confirm`, `password-change-error`).
- `tests/unit/scripts/e2e/cypress-spec-globs.spec.ts` is a graph neighbor, but this file doesn't reference it.

## Notes
- Wrappers are unmounted by the shared setup (`enableAutoUnmount`). `afterEach` only clears the DOM nodes that cases added by hand.
- Error-text assertions use raw i18n keys such as `users-form.password-dont-match`.
- The "after the switch" cases use `Promise.withResolvers` to hold `changePassword` pending across the viewer change.
- The scenario is that the Profile page stays mounted when another tab's `login` broadcast swaps the person.
- Besides the component, the test imports `useSessionStore` from `@/infrastructure/session.ts`, `useNotificationsStore` from `@guebbit/vue-toolkit`, and `i18n` / `loadLocale` from `@/i18n`.
