---
source: src/ui/organisms/ItemDetailHero.vue
source_sha256: b346f0f95268e79b4df6d4a506022ec51ced1a71e70647304d9fe77209b21a43
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:31:40.148111+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/ItemDetailHero.vue

## Purpose
The hero block at the top of a detail page. It shows the record's picture, or a fallback icon tile if the record type has no picture. Beside that it shows the eyebrow, title and description. Whether a picture renders is controlled by `hasImage`, a property of the record's type. It is not inferred from whether `imageUrl` is present.

## Key elements
- **Props** (via `defineProps`; `hasImage` is destructured):
  - `title` (required) is the main heading.
  - `description` (required) is the body copy under the title.
  - `eyebrow` is an optional small line above the title (`string | number | null`). It renders when it is not `undefined` or `null`, so `0` and `""` still render.
  - `hasImage` says whether this kind of record has a picture at all. It has no explicit default, because Vue casts an absent boolean prop to `false`.
  - `imageUrl` and `thumbnailUrl` are the record's unresolved URLs. They are only read when `hasImage` is set.
  - `imageAlt` is the alt text. It is documented as required whenever `hasImage` is set, and falls back to `title` if omitted.
- **Image branch** (`hasImage`): renders `LazyImage` at 72×72 with `eager`, `rounded-xl` and `elevation-4`. It receives `src` and `thumbnail-src`.
- **Icon branch** (otherwise): a `size-18` gradient tile (`from-detail-accent`) with `aria-hidden="true"` that holds the `icon` slot.
- **Text column**: an optional eyebrow `<p>`, an `<h2>` title and a description `<p>`. These use `wrap-anywhere` and `min-w-0` so long text wraps.
- **Scoped style**: `.detail-hero` sets `--glow-color` to `var(--detail-accent)`.

## Relationships
- The dependency graph lists no neighbors for this file.
- In code, it imports `CardDetail` and `LazyImage` and uses them as the wrapper and the picture renderer. The `.surface-glow` class is defined in a global stylesheet. This file only supplies the glow colour.

## Notes
- `hasImage` is separate from `imageUrl` on purpose. Products and users have an image field, so an empty one shows `LazyImage`'s stand-in. Orders have no image field, so they leave `hasImage` unset and keep the icon tile. This avoids showing a "missing picture" for a record that never had one.
- The icon tile's `size-18` matches the image's 72px box, so swapping between the two does not shift the text beside it.
- The icon tile is `aria-hidden`, so it is decorative only.
