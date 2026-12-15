---
source: src/modules/account/tests/password-reset-confirm-view.spec.ts
source_sha256: 6515f865e95ee889ae45b3fd0d32367b06a6ab11d08a48914cf54560d225011b
context_sha256: c183dfa0d47a1bb0e8ae080cda74b5a05af89c0d51b5306397ddfec3f807594c
generated_at: 2026-12-14T10:25:43.260114+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/password-reset-confirm-view.spec.ts

## Purpose
Vitest spec that mounts the real `PasswordResetConfirm` page in both `setup` and `reset` modes. It verifies when the Terms-of-Service checkbox is shown and when the acceptance flag is sent. The setup page always shows the box unticked. The reset page shows it only after the API answers 422 naming `termsAccepted`. The tick is sent only while the box is visible. `confirmPasswordReset` is spied at the auth store, so no HTTP is involved.

## Key elements
- `wireModulesIntoCore()`: called at import time to register modules into the core before the router is built.
- `VALID_PASSWORD`: `'Str0ng!Passw0rd'`, a password the shared composition rule accepts.
- `router`: a memory-history router using the real module routes (`collectModuleRoutes(enabledModules)`) under `/:locale`.
- `mountPage(mode)`: spies on `useAccountAuthStore().confirmPasswordReset` before mounting. It installs the router, Vuetify and i18n, and stubs `RouterLink` as a plain `<a>`. Returns `{ wrapper, confirm }`.
- `submit(wrapper, tick = false)`: types the password into both password inputs, optionally ticks `[data-test=password-reset-terms-accepted] input`, submits the form, then flushes promises.
- `termsBox(wrapper)`: finds `[data-test=password-reset-terms-accepted]`.
- `beforeEach`: sets a fresh Pinia, loads the `en` locale, and navigates to `/en/account-setup#token=a-token`.

Test cases:
- Setup mode:
  - The box is shown unticked.
  - Nothing is sent until the box is ticked.
  - Once ticked, the call is `('a-token', pw, pw, true)`.
- Reset mode:
  - The box is hidden and the call is `('a-token', pw, pw, undefined)`.
  - A 422 for `termsAccepted` reveals the box, and the retry with the tick is sent as `true`.

## Relationships
- `src/modules/account/views/PasswordResetConfirm.vue`: the component under test, mounted with `props: { mode }`.
- `src/modules/account/stores/auth.ts`: `useAccountAuthStore().confirmPasswordReset` is the spied method, and its argument list (token, password, confirmation, terms flag) is asserted.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` prepares module wiring so the real routes and i18n work.
- `tests/support/unit/fixtures.ts`: `aProblem(422, [...])` builds the rejected API problem for the reset-mode case.

## Notes
- The spy must be created before mount, which is why `mountPage` does it first.
- The token comes from the URL hash (`#token=a-token`) set in `beforeEach`. Both modes use the same `/en/account-setup` route.
- `RouterLink` is stubbed because the Terms and Privacy pages live in another module that this router doesn't include.
- Reset-mode retry test: the first `confirm` call is `mockRejectedValueOnce` with the 422 problem, and later calls resolve. The test asserts only the last call (`toHaveBeenLastCalledWith`).
