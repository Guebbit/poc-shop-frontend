---
source: src/ui/molecules/FormImageUpload.vue
source_sha256: f467f6441998c4335cc7f8d0de33cd95fd39b25a19daac5256eed07411d9abc8
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:28:03.523398+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/FormImageUpload.vue

## Purpose
An image-picker form field: a Vuetify `v-file-input` with a live preview of the picked file (or the record's existing image) and an optional upload-progress bar. The parent controls the progress through a prop. It gives image-upload forms one consistent field with shared labels, hints and error handling.

## Key elements
- **Props** (destructured from `defineProps`):
  - `label` and `hint` override the default i18n copy.
  - `currentImageUrl` is the stored image, shown as the initial preview on edit forms.
  - `errorMessages` holds validation errors.
  - `progress` is a 0–100 upload percentage.
  - `disabled` disables the picker.
- **`pickedFile`** is a `defineModel<File | undefined>()`. It is the single selected file, bound to `v-file-input`.
- **`normaliseSelection`** collapses an array selection (Vuetify types the model as `File | File[] | null`) into a single `File`, or `undefined`.
- **`objectUrl`** is a ref holding the `URL.createObjectURL` result for the picked file.
- **`releaseObjectUrl`** revokes and clears the current object URL. It is a no-op when none is held.
- **Watcher on `pickedFile`**:
  - It revokes the old URL, then creates a new one if a file is selected.
  - If the model was set to an array, it rewrites the model to the single file.
- **`onBeforeUnmount(releaseObjectUrl)`** releases the blob when the field is destroyed.
- **`isUploading`** is true when `progress !== undefined`. **`progressPercent`** is the rounded percentage.
- **`previewSource`** is `resolveImageUrl(objectUrl ?? currentImageUrl)`.
- **Template**:
  - `v-file-input` accepts `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE`, has `persistent-hint`, is clearable, and uses an `$upload` inner icon.
  - An `<img>` preview is rendered only when `previewSource` is truthy.
  - A `v-progress-linear` with `data-testid="upload-progress"` shows a localized percent label while uploading.

## Relationships
No graph neighbors are listed, so this file has no recorded interactions with other files in the dependency graph. It is self-contained apart from library and shared-utility imports, such as `vue-i18n`'s `useI18n` for the `image-upload-form.*` translation keys (`label`, `hint`, `preview-alt`, `upload-progress`).

## Notes
- `progress` being `undefined` (no upload, bar hidden) is different from `0` (upload started, nothing sent yet, bar shown).
- The object URL lives in a ref, not a computed, so each URL can be revoked. A computed would create a new URL on every re-evaluation and leak the old ones.
- `resolveImageUrl` is applied to the stored image URL because the API returns paths relative to itself. A bare `/images/…` would otherwise resolve against the app's origin and 404 when the two differ. It does nothing to the object URL.
- The progress bar uses a `data-testid` because `v-file-input` renders its own internal `.v-progress-linear`. A class selector in tests would match that one too.
- The parent form only ever holds a single `File`, because array selections are collapsed back into the model.
- `errorMessages` is designed to work with `useStructureFormValidation`'s `formErrors` / `showFormErrors`.
