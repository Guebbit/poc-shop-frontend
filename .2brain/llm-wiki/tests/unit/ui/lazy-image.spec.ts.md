---
source: tests/unit/ui/lazy-image.spec.ts
generated_at: 2026-12-19T12:33:00.227421+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/lazy-image.spec.ts

## Purpose
Vitest unit tests for the `LazyImage.vue` molecule (`src/ui/molecules/LazyImage.vue`). They pin the component's non-obvious behaviours: when the placeholder is shown, what `alt` text is announced, how failure state resets between records, and how loading and layout are configured. The tests exist because these behaviours are invisible until they break, so they are covered here and not left to the visual suite.

## Key elements
- **`beforeAll(() => loadLocale('en'))`**: loads the English dictionary. Without it, `t('image.placeholder-alt')` returns the key, and a test comparing the key to itself would pass while proving nothing.
- **`PLACEHOLDER_ALT`**: read from the English locale JSON (`image['placeholder-alt']`) instead of being hard-coded.
- **`mountImage(props)`**: mounts `LazyImage` with the Vuetify and i18n plugins and a default `alt` of "Photo of Blue Widget".
- **`mainImage(wrapper)`**: the last `img` in the wrapper, which is the full-image layer.
- **`thumbnailImage(wrapper)`**: finds `[data-test="lazy-image-thumbnail"]`.
- **Test groups:**
  - **Which picture is shown**
    - The `src` is resolved against `instance.defaults.baseURL`.
    - `undefined`, `null` and `''` all give the placeholder image (`/images/no-image-placeholder.svg`) and `data-placeholder="true"`.
    - The placeholder appears only after an `error` event.
    - Changing `src` clears the failed state.
  - **What it announces**
    - The caller's `alt` is used for a real image.
    - The placeholder alt is used when the stand-in is shown.
    - `alt=""` stays empty in every tier, including the placeholder.
  - **How it loads**
    - `loading` is `lazy` by default and `eager` with `eager: true`.
    - The wrapper's style reserves the box with `width` and `aspect-ratio: W / H`.
    - `max-width: 100%` is always present.
    - `fill` gives `width: 100%` with no pixel width.
    - `roundedClass` is applied as a class.
    - With no thumbnail there is exactly one `img`.
  - **The thumbnail tier**
    - The thumbnail renders as a second `img`, resolved against the API origin.
    - It is decorative, with `alt=""` and `aria-hidden="true"`.
    - It is independent of `src`.
    - It is removed once the full image fails.

## Relationships
This file has no listed dependency-graph neighbors. It imports the component under test, the Vuetify plugin, the i18n module (`i18n`, `loadLocale`), the HTTP client `instance` (for the expected base URL of image sources) and the English locale JSON (for the expected placeholder alt text).

## Notes
- Failure state is per-URL: one component instance reused by a `v-for` must not leave later rows stuck on the placeholder.
- `alt=""` marks an image as decorative (for example the navigation avatar) and must not be replaced by the placeholder alt.
- The thumbnail is never derived from `src`. A record can have an image and no thumbnail, such as a remote image or an upload whose digest job has not finished.
