---
source: tests/unit/ui/form-image-upload.spec.ts
source_sha256: 622ac8d8a92cb0d4f96ae5418b60852e0a866192c2abbb7f56e9bbc45b155dee
context_sha256: fe7576bfca76f559fac15b25b5a3ac5c9a53752b2b8e7ce4e1d85a3b459ffacc
generated_at: 2026-12-19T12:32:37.987998+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/form-image-upload.spec.ts

## Purpose
Unit tests for the `FormImageUpload.vue` molecule. The file's main concern is the component's ownership of a browser resource: object URLs from `URL.createObjectURL`, which stay pinned in memory until `revokeObjectURL` is called. A leaked revoke is invisible in the UI and in other assertions, so the specs count creates and revokes through stubs. They also cover the preview, the progress bar, and the field wiring.

## Key elements
- **`created` / `revoked`**: arrays that record every object URL minted and revoked. `beforeEach` resets them and replaces `URL.createObjectURL` and `URL.revokeObjectURL` with `vi.fn` stubs that produce `blob:mock/N` URLs.
- **`served()`**: builds the expected `src` for a stored image as `instance.defaults.baseURL` plus a relative image path. It reads the axios instance so the spec can't agree with a stale `.env`.
- **`makeFile(name)`**: creates a small `image/png` `File`.
- **`mountUpload(props)`**: mounts `FormImageUpload` with the `vuetify` and `i18n` plugins.
- **Object-URL resource suite**: asserts these cases:
  - Exactly one URL is minted per pick.
  - The previous URL is revoked when a pick is replaced.
  - The URL is revoked when the field is cleared.
  - The URL is revoked on unmount.
  - Nothing is revoked if nothing was ever picked.
- **Preview suite**:
  - The existing image (`currentImageUrl`) shows when nothing is picked.
  - A picked file takes precedence over the existing image.
  - No `img` renders when there is neither.
  - The existing image returns after the pick is cleared.
- **Progress bar suite**: selected by `[data-testid=upload-progress]`.
  - The bar is hidden when `progress` is undefined.
  - `progress: 0` shows the bar.
  - `progress: 42` shows the bar.
  - `aria-valuenow` rounds 42.6 to `'43'`.
  - A whole percentage such as 42 is reported as `'42'`.
- **Field suite**:
  - The `accept` attribute equals `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE`.
  - `errorMessages` are rendered.
  - `disabled` disables the file input.
  - An array `modelValue` is collapsed to a single `File` in the last `update:modelValue` emit.

## Relationships
- `tests/support/stub.ts`: provides `asStub`, used to feed a `File[]` into a prop typed for a single file in the array-collapse test.
- `tests/support/unit/mounted-vm.ts`: provides `nextRenderTick(wrapper)`, awaited after prop changes so the DOM and watchers settle.

## Notes
- The component under test and its other imports (`@/ui/vuetify`, `@/i18n`, `@/infrastructure/utils/uploads`, `@/infrastructure/http/client`) are outside the two support-file neighbors above.
- Don't select the progress bar by `.v-progress-linear`. Vuetify's `v-file-input` renders its own bar inside the field loader, so that class matches even when the component's bar is absent. The test would then pass in both states and assert nothing.
- The progress rounding is asserted on `aria-valuenow`, not the visible label. The label is a lazily loaded i18n message and renders as the raw key in unit tests.
- `progress === 0` (request started, nothing sent) must show the bar, while `undefined` (idle) hides it. A truthiness check would get this wrong.
- The array-collapse behavior exists because Vuetify types the `v-file-input` model as `File | File[] | null`, while every `imageUpload` field in the contract is a single file.
- The "revokes nothing" test guards against `releaseObjectUrl` calling revoke with `undefined`.
