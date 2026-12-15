---
source: tests/unit/ui/form-image-upload.spec.ts
generated_at: 2026-12-14T15:09:28.072244+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/form-image-upload.spec.ts

## Purpose
Vitest unit spec for `FormImageUpload.vue` (`@/ui/molecules`). The component's main risk is owning a resource: `URL.createObjectURL` pins a picked blob in memory until `revokeObjectURL` is called. The spec asserts those revokes against counted stubs, because a missed revoke is invisible in the UI. It also pins the preview, progress-bar and field behaviours.

## Key elements
- `served()` — builds the expected preview `src` for a stored image from `instance.defaults.baseURL` (the axios instance) plus a fixed `/images/existing.png` path used by the tests. This avoids agreeing with a stale `.env`.
- `created` / `revoked` — arrays that record every object URL minted and revoked. A `beforeEach` resets them and replaces `URL.createObjectURL` and `URL.revokeObjectURL` with `vi.fn` mocks that produce `blob:mock/N`.
- `makeFile(name)` — builds a tiny `image/png` `File`.
- `mountUpload(props)` — mounts `FormImageUpload` with the `vuetify` and `i18n` plugins.
- **Object-URL resource** tests:
  - exactly one URL is minted per pick;
  - replacing a pick revokes the old URL;
  - clearing revokes it;
  - unmounting revokes it;
  - nothing is revoked if nothing was ever picked (guards `releaseObjectUrl` against revoking `undefined`).
- **Preview** tests:
  - `currentImageUrl` is shown when nothing is picked;
  - a picked file takes precedence;
  - no `img` renders when there is neither;
  - clearing the pick falls back to the existing image.
- **Progress bar** tests (selected via `[data-testid=upload-progress]`):
  - hidden when `progress` is `undefined`;
  - shown at `0` and at `42`;
  - `aria-valuenow` is rounded (`42.6` gives `'43'`, `42` gives `'42'`).
- **Field** tests:
  - the `accept` attribute equals `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE`;
  - `errorMessages` are rendered;
  - `disabled` is applied to the file input;
  - an array model value is collapsed to a single `File` in the last `update:modelValue` emit.

## Relationships
- `tests/support/stub.ts` — `asStub<File>([file])` lets the array-selection test feed a `File[]` where a `File` is typed.
- `tests/support/unit/mounted-vm.ts` — `nextRenderTick(wrapper)` is awaited after prop changes so the DOM has updated before assertions.
- Also imports the component, `@/ui/vuetify`, `@/i18n`, `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE` from `@/infrastructure/utils/uploads`, and the axios `instance` from `@/infrastructure/http/client`.

## Notes
- Query the progress bar by `data-testid`, not `.v-progress-linear`. Vuetify's `v-file-input` renders its own progress bar, so the class would match even when the component's bar is absent.
- `progress === 0` must show the bar; only `undefined` hides it. A truthiness check would get this wrong.
- Progress is asserted through `aria-valuenow`. The visible label is an i18n message whose dictionary loads lazily, so it renders as a raw key in unit tests.
- The preview expects the API's origin prefixed onto stored image paths, because a relative `/images/…` would resolve against the app's own origin.
- Array collapsing is needed because Vuetify types the `v-file-input` model as `File | File[] | null`, while every `imageUpload` field in the contract is a single file.
