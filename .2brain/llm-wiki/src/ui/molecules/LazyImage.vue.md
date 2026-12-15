---
source: src/ui/molecules/LazyImage.vue
source_sha256: e15c41bd1f8a52de5575c0ea05b9480151df499fad45ec6cbe8d227d467aefb2
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:28:39.306173+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/LazyImage.vue

## Purpose
A Vue single-file component that renders one record's picture in three tiers: a blurred thumbnail first, the full image lazily on top, and a bundled placeholder icon when there is no image. It centralizes four things every stored-image site needs. It resolves API paths against the API host, shows a stand-in for missing images, defers off-screen loads, and reserves a box of known proportions so rows don't jump.

## Key elements
- **Props** (via `defineProps` with destructuring):
  - `src`, `thumbnailSrc`: the record's `imageUrl` and `thumbnailUrl`, passed as the API returned them. The component resolves them itself.
  - `alt`: required.
  - `width` and `height`: both default to 96.
  - `eager`: loads immediately instead of lazily.
  - `fill`: stretches the box to the container's width.
  - `roundedClass`: a Tailwind class, default `rounded-md`. `rounded-full` makes an avatar.
- **State**:
  - `failed` is set on the full image's `error`.
  - `loaded` is set on its `load`.
  - A `watch` on `src` resets both, so a recycled instance gets a fresh state.
- **Computeds**:
  - `fullSource` is `resolveImageUrl(src)`, or `undefined` once failed.
  - `thumbnailSource` is the same for `thumbnailSrc`.
  - `isPlaceholder` is true when `fullSource` is `undefined`.
  - `displayedSource` is `fullSource` or `placeholderImageUrl()`.
  - `boxStyle` sets the width and `aspectRatio`. It adds `maxWidth: 100%` unless `fill` is set.
- **Template**:
  - A wrapper `div` with `data-test="lazy-image"` and `data-placeholder="true"` when it shows the placeholder.
  - An optional decorative thumbnail `img` (`data-test="lazy-image-thumbnail"`), blurred and `scale-105`.
  - The main `img`, which uses `loading` lazy or eager, `decoding="async"` and a 300ms opacity fade.

## Relationships
- The dependency graph lists no neighbors for this file, so no file-to-file interactions are documented here.
- In the code it calls `resolveImageUrl` and `placeholderImageUrl` (imported from an images utility module) and uses `useI18n` from `vue-i18n` for the placeholder alt text.

## Notes
- **Alt text**:
  - The placeholder replaces `alt` with the translated placeholder string, because the icon is not a picture of the item.
  - An empty `alt=""` is never replaced. It marks the image as decorative in every tier, for example the avatar in the nav account button.
  - The thumbnail always has `alt=""` and `aria-hidden="true"`, so the image isn't announced twice.
- **Thumbnails**:
  - `thumbnailSrc` and `src` are independent fields, with no width parameter.
  - If `thumbnailSrc` is omitted (remote image, or digest job pending), the component acts as a plain lazy image.
  - The thumbnail stays mounted after the full image loads. Unmounting it would leave an empty box during the 300ms fade.
  - The full image has `opacity-0` only while a thumbnail exists and `loaded` is false.
- **Lazy loading** uses native `loading="lazy"`, not an `IntersectionObserver`, so the browser's own heuristics apply. Use `eager` for above-the-fold images such as a detail-page hero.
- **Failure handling**: one `failed` flag covers both tiers. If the full image errors, the thumbnail is also dropped and the placeholder shows.
- **Placeholder layout**: it is icon-sized (`max-h-24 max-w-24`), centered and uncropped (`object-contain`). Real images use `object-cover`.
- `eager` has no default on purpose, because Vue already casts an absent boolean prop to `false`.
