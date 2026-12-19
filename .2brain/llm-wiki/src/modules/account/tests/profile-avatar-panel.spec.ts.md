---
source: src/modules/account/tests/profile-avatar-panel.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:26:57.597832+00:00
=======
source_sha256: eef1fd5885d0b9e501fff7b14131550ed2d475e9eb941e2366508f15afced5c5
context_sha256: 6fbb7dd930c180bb4bec319aa6731f03a4b4f4a9eb1a8650eb5374ce4972594f
generated_at: 2026-12-19T06:15:37.171514+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-avatar-panel.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest spec for `ProfileAvatar.vue`, the account avatar panel. It covers two behaviors: the remove button appears only while the account has a picture, and a picture write refused with HTTP 412 (the account changed since it was loaded) makes the panel show an in-place warning with a "reload latest" action.

## Key elements
- **`updateProfile` / `fetchProfile`**: shared `vi.fn()` mocks so tests can count calls and set resolved or rejected values.
- **`profile`**: a `ref<{ imageUrl?: string } | undefined>` that a test sets before mounting.
- **`vi.mock('../stores/profile.ts', …)`**: replaces `useAccountProfileStore` with a stand-in. It exposes `profile`, `uploadingAvatar` and `removingAvatar` (both `ref(false)`), `updateProfile` and `fetchProfile`. The real store would need a transport.
- **`mountPanel(imageUrl?)`**: sets `profile.value = { imageUrl }` and mounts `ProfileAvatar` with the `vuetify` and `i18n` plugins.
- **`uploadRefused()`**: local helper in the 412 suite. It makes `updateProfile` reject with the 412 problem and mounts the panel. It then emits `update:modelValue` with a `File` on the `FormImageUpload` component, waits until `updateProfile` has been called, flushes promises, and returns the wrapper.
- **`PRECONDITION_FAILED`**: an `aProblem(412, [{ code: 'PRECONDITION_FAILED', … }])` envelope.
- **Remove button suite** (`[data-test=profile-avatar-remove]`):
  - The button is present when the account has an image.
  - The button is absent when it has none.
  - Pressing the button twice before the first answer calls the dialog `confirm` once and `updateProfile` once.
- **412 suite**:
  - A refused upload shows `[data-test=profile-avatar-error]`. It contains `generic.error-stale-record` and has a `warning` class, and the reload button is offered.
  - A refused removal also offers the reload button.
  - Clicking `[data-test=profile-avatar-reload-latest]` calls `fetchProfile(true)` and clears the reload button.
  - A 500 error shows a non-empty plain error with no reload offer.

## Relationships
- **`src/modules/account/components/ProfileAvatar.vue`**: the component under test, mounted for every case.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at module load, before the mocks and tests.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem(status, errors)` to build the rejected API error.
- **`tests/support/unit/mounted-vm.ts`**: provides `emitOn(...)`, used to fire `update:modelValue` on `FormImageUpload`.
- Other imports: `useDialogStore` (its `confirm` is spied on), `i18n`, `vuetify`, and `FormImageUpload`.

## Notes
- `beforeEach` sets a fresh active Pinia and calls `vi.clearAllMocks()`. Because it clears mocks, each test that needs a result must set its own `mockResolvedValue` or `mockRejectedValue`.
- The 412 tests chain promises and return them instead of using `async`/`await`.
>>>>>>> core
