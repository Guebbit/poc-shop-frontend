---
source: src/modules/account/tests/profile-avatar-panel.spec.ts
generated_at: 2026-12-14T10:26:57.597832+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-avatar-panel.spec.ts

## Purpose
Vitest spec for `ProfileAvatar.vue`, the account avatar panel. It covers two behaviors: the remove button appears only when the account has a picture (no `imageUrl` means nothing to clear), and a picture write rejected with HTTP 412 (account changed since load) shows an in-place warning with a "reload latest" action that re-reads `/account`.

## Key elements
- `updateProfile` / `fetchProfile`: shared `vi.fn()` mocks standing in for the store's write and read, so tests can count calls.
- `profile`: a shared `ref<{ imageUrl?: string }>` that tests set before mounting.
- `vi.mock('../stores/profile.ts', ...)`: replaces `useAccountProfileStore` (in `src/modules/account/stores/profile.ts`) with a stub exposing `profile`, `uploadingAvatar`, `removingAvatar` (both `ref(false)`), `updateProfile`, and `fetchProfile`. The real store would need a transport.
- `mountPanel(imageUrl?)`: sets `profile` and mounts `ProfileAvatar` with the `vuetify` and `i18n` plugins.
- `uploadRefused()`: mocks `updateProfile` to reject with a 412 problem, emits `update:modelValue` with a `File` on `FormImageUpload`, waits for `updateProfile` to be called, flushes promises, and returns the wrapper.
- `PRECONDITION_FAILED`: a 412 problem built with `aProblem`, containing a `PRECONDITION_FAILED` error.
- Test groups:
  - **Remove button:** shown with a picture, absent without one, and a double click before the first answer calls `confirm` and `updateProfile` only once.
  - **412 handling:**
    - An upload refused with 412 shows a warning-styled `profile-avatar-error` alert containing `generic.error-stale-record`, plus a reload button.
    - A refused removal warns the same way.
    - Pressing "reload latest" calls `fetchProfile(true)` and clears the reload offer.
    - A non-412 failure (500) shows a plain error with no reload offer.

## Relationships
- `src/modules/account/components/ProfileAvatar.vue`: the component under test, mounted and queried through `data-test` hooks (`profile-avatar-remove`, `profile-avatar-error`, `profile-avatar-reload-latest`).
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the tests run.
- `tests/support/unit/fixtures.ts`: `aProblem(status, errors)` builds the rejection payloads.
- `tests/support/unit/mounted-vm.ts`: `emitOn(...)` fires `update:modelValue` on the `FormImageUpload` component.
- Also uses the dialog store's `confirm` (spied to resolve `true`), `i18n` and `vuetify` for mounting, and `FormImageUpload` as the upload child to find.

## Notes
- `beforeEach` sets a fresh Pinia and calls `vi.clearAllMocks()`. Mocks set with `mockResolvedValue` or `mockRejectedValue` inside a test are therefore not carried across tests.
- Most async tests return promise chains instead of using `async`/`await`.
