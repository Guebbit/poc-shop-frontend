---
source: src/modules/account/tests/profile-avatar-panel.spec.ts
source_sha256: eef1fd5885d0b9e501fff7b14131550ed2d475e9eb941e2366508f15afced5c5
context_sha256: 6fbb7dd930c180bb4bec319aa6731f03a4b4f4a9eb1a8650eb5374ce4972594f
generated_at: 2026-12-19T11:14:01.476617+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-avatar-panel.spec.ts

## Purpose
Vitest spec for `ProfileAvatar.vue`, the account profile avatar panel. It covers two behaviors: the remove button appears only when the account has a picture, and a picture write rejected with HTTP 412 (the account changed since it was loaded) shows an in-place warning with a "reload latest" action.

## Key elements
- **`updateProfile` / `fetchProfile`**: shared `vi.fn()` mocks, so cases can count calls and set resolved or rejected values.
- **`profile`**: a shared `ref` holding the record the panel reads. Each test sets it before mounting.
- **`vi.mock('../stores/profile.ts')`**: replaces `useAccountProfileStore` with a stub. The stub exposes `profile`, `uploadingAvatar` and `removingAvatar` (both `ref(false)`), `updateProfile` and `fetchProfile`. The real store would need a transport.
- **`beforeEach`**: installs a fresh Pinia and runs `vi.clearAllMocks()`.
- **`mountPanel(imageUrl?)`**: sets `profile.value` and mounts `ProfileAvatar` with the `vuetify` and `i18n` plugins.
- **`PRECONDITION_FAILED`**: a 412 problem built with `aProblem`, standing in for the envelope `onResponseReject` builds.
- **`uploadRefused()`**: makes `updateProfile` reject with the 412 and mounts the panel. It emits `update:modelValue` with a `File` on the `FormImageUpload` component, waits for `updateProfile` to be called, flushes promises, and returns the wrapper.
- **Remove button tests**:
  - The `[data-test=profile-avatar-remove]` button exists with a picture and is absent without one.
  - Pressing it twice before the first answer calls `confirm` once and `updateProfile` once. `useDialogStore().confirm` is spied to resolve `true`.
- **412 tests**:
  - A refused upload shows `[data-test=profile-avatar-error]` with the `generic.error-stale-record` text and a `warning` class, plus the `profile-avatar-reload-latest` button.
  - A refused removal also shows the reload button.
  - Clicking "reload latest" calls `fetchProfile(true)` and removes the reload button.
  - A 500 failure shows a non-empty error and no reload button.

## Relationships
- **`src/modules/account/components/ProfileAvatar.vue`**: the component under test. It is mounted and queried through its `data-test` hooks.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at import time, before the tests run.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem(status, errors)` for building the rejected API errors.
- **`tests/support/unit/mounted-vm.ts`**: provides `emitOn` for emitting `update:modelValue` from the `FormImageUpload` child.

## Notes
- The store is mocked, so these tests exercise only the component's own logic, not real store or network behavior.
- `profile` and the mocks are module-level shared state. Isolation depends on `beforeEach` clearing mocks and each test setting `profile` through `mountPanel`.
- The double-click test fires both clicks with `Promise.all` before awaiting. This checks that the remove action runs only once while it is in flight.
- The stale-record message is asserted through `i18n.global.t('generic.error-stale-record')`, not a hardcoded string.
