---
source: src/modules/account/components/ProfileAvatar.vue
source_sha256: a37076197dfba35f894ba7412cae412dbf7aab9496d6e8fd2d09063bae9ea8cd
context_sha256: 551bece64d1b6232698d35c1b14ca9aeb4a8a9560bd2d4a600c78d02e17b8a6e
generated_at: 2026-12-14T10:09:40.169010+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfileAvatar.vue

## Purpose
The profile picture panel on the account page. It has a file picker that uploads as soon as a file is chosen (there is no separate save step, because the picture is not part of the details form below it) and a button to remove the current picture. Upload and remove act on the same single picture, so they share one error surface.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'ProfileAvatar'`, which gives the SFC a stable name for devtools and `<KeepAlive>`. `<script setup>` can't declare a name itself.
- **`pickedFile`**: ref bound to `FormImageUpload` via `v-model`. It is reset to `undefined` once an upload settles, whether it succeeded or failed.
- **`errorMessage`**: client-side validation message, taken from the first issue of `imageUploadSchema.safeParse(file)`.
- **`watch(pickedFile, …)`**: runs on each new pick.
  - A cleared value returns early, so the reset after an upload doesn't wipe the failure just raised.
  - A new pick clears the previous avatar error and stale state, then validates the file.
  - An invalid file sets `errorMessage` and is cleared without uploading.
  - A valid file is uploaded through `trackUpload(file, options => updateProfile({ imageUpload: file }, options))`. Success shows a toast; failure goes to `reportAvatarFailure`.
- **`busy`**: `uploadingAvatar || removingAvatar`. It disables the picker and the remove button so two `PATCH /account` requests can't run concurrently.
- **`useBlockingError()`**: one shared instance (`avatarError`, `reportAvatarError`, `warnAvatarError`, `clearAvatarError`) rendered next to the picker.
- **`useStaleRecord(...)`**: provides `isStale`, `handleStaleSave`, `reloadLatest` and `clearStale`. Reloading calls `profileStore.fetchProfile(true)`.
- **`reportAvatarFailure`**: if `handleStaleSave` recognises the error as a 412, it shows the stale warning. Any other error goes to `reportAvatarError`.
- **`handleRemove`**: wrapped in `singleFlight`.
  - It opens a confirm dialog via `useDialogStore().confirm`.
  - If accepted, it clears errors and calls `updateProfile({ imageUrl: null })`.
  - Success shows a toast; failure goes to `reportAvatarFailure`.
- **Template**: a heading, `FormImageUpload` (current image from `profile?.imageUrl`, with progress, disabled state and field-error props), a remove `v-btn` shown only when an image exists, an `InlineErrorAlert` (warning type when stale, otherwise error), and a "reload latest" button shown when stale.
- **Test hooks**: `data-test` attributes `profile-avatar-input`, `profile-avatar-remove`, `profile-avatar-error` and `profile-avatar-reload-latest`.

## Relationships
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore` supplies `profile`, the `uploadingAvatar` and `removingAvatar` flags (via `storeToRefs`), and the `updateProfile` and `fetchProfile` actions.
- **`src/modules/account/views/Profile.vue`**: the page that hosts this panel. The comment says the details form below it keeps what the user has typed after a stale reload, because `Profile.vue` skips hydrating a dirty form.
- **`src/modules/account/tests/profile-avatar-panel.spec.ts`**: the spec for this panel. It presumably uses the `data-test` selectors above.
- **`src/modules/account/index.ts`**: the account module entry. This file doesn't reference it directly.
- **Other imports**: the file also pulls in the confirm dialog store, `FormImageUpload`, `InlineErrorAlert`, the upload-progress composable, and the `single-flight`, `use-blocking-error`, `use-stale-record` and `uploads` utilities from `@/infrastructure/utils/`. Toasts are sent through `useNotificationsStore` from `@guebbit/vue-toolkit`.

## Notes
- Client-side validation is for user-facing messages only. The comments say the backend's upload limiter and image pipeline are the real gate.
- Removal must send `imageUrl: null`. `undefined` means "not sent" and leaves the stored picture alone, and `''` is rejected with a 422 by the contract's `minLength: 1`.
- The `{ imageUpload, ...rest }` split mirrors `src/modules/users/store.ts`.
- The error-handling flow is described in `docs/understand/request-flow.md`.
