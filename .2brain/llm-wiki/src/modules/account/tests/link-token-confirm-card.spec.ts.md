---
source: src/modules/account/tests/link-token-confirm-card.spec.ts
source_sha256: 2253ce2bc673d3be1ba785382911635bcd3edda4851bca319e5d0974cec062d8
context_sha256: 049c9e8c1a72ffce1f710a875b307690232ccc2f7b6769e3211597e95b386052
generated_at: 2026-12-14T10:23:19.159655+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/link-token-confirm-card.spec.ts

## Purpose
Vitest spec that mounts the real `VerifyEmailConfirm`, `EmailChangeUndo` and `AccountRestore` pages, which all share `LinkTokenConfirmCard`. It checks that the token is read from the `#token=` URL fragment and scrubbed from the URL, that nothing is spent on mount, that submit spends exactly that token and navigates to the page's own route, and that a refusal blocks the form in place.

## Key elements
- `router`: a memory-history router with a `/:locale` parent route whose children come from `collectModuleRoutes(enabledModules)`. Success navigation resolves route names through it.
- `mountPage(page, action)`: spies on the named profile-store action (`confirmEmailVerification`, `undoEmailChange` or `restoreAccount`) with a resolved mock **before** mounting. It then mounts the page with the router, vuetify and i18n plugins. After mounting it spies on `router.push`. It returns `{ wrapper, spend, navigate }`.
- `submit(wrapper)`: triggers submit on the form and awaits `flushPromises`.
- `beforeEach`: sets a fresh active Pinia and loads the `en` locale.
- Test cases:
  - Verify-email: the token is prefilled from the fragment, the hash is cleared, and nothing is spent on mount.
  - Verify-email: submit calls the action once with `abc123` and pushes `{ name: 'Home' }`.
  - Verify-email: an empty token is refused, a validation message is shown, and nothing is sent.
  - Verify-email: a rejected token (`TOKEN_INVALID`) shows `verify-email-confirm-error` and does not navigate.
  - Email-change undo: submit spends `undo1` and pushes `{ name: 'Login' }`.
  - Account-restore: uses the ordinary tone, with no `.v-alert` and no `bg-error` on the submit button. Submit spends `res1` and lands on `Login`. A 422 error with `field: 'token'` appears under the field rather than in the alert. A 422 error with no field shows `account-restore-error`.

## Relationships
- `src/modules/account/views/VerifyEmailConfirm.vue`, `src/modules/account/views/EmailChangeUndo.vue`, `src/modules/account/views/AccountRestore.vue`: the components under test.
- `src/modules/account/stores/profile.ts`: `useAccountProfileStore` is the spy target, so the views' store calls are mocked at the store level.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to register the modules.
- `tests/support/unit/fixtures.ts`: `aProblem(status, errors)` builds the rejected problem payloads.
- Also uses `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- The store action must be spied before mount because the views destructure it at setup.
- `router.push` is spied only after mount, so the fragment scrub (a `replace`) still runs for real. The tests assert the push target, not whether the test router could actually reach it.
- Restoring an account lands on `Login` because it signs nobody in.
- Tests read the token from the fragment via `router.push('/en/...#token=...')`. The empty-token test pushes the URL with no fragment.
