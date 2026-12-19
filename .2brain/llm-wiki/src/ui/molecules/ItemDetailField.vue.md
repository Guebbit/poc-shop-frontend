---
source: src/ui/molecules/ItemDetailField.vue
<<<<<<< HEAD
generated_at: 2026-12-14T13:28:21.917985+00:00
=======
source_sha256: a5264694143fbb43cc23f9514a415b2f230d534bc914bef7ea9454372517bd34
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T06:24:48.057961+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/ItemDetailField.vue

## Purpose
<<<<<<< HEAD
A read-only Vue component that detail pages use to show one label/value pair. It renders an accent-colored icon tile beside an uppercase label and its value. The tile color follows the page accent (`--detail-accent`), which the parent view sets.

## Key elements
- **Props** (`defineProps`):
  - `label: string`: the field label.
  - `value?: string | number | null`: the value to show.
  - `icon?: Component`: an icon component, such as a `lucide-vue-next` import. It is not an emoji or glyph string, so it renders as a sized, `aria-hidden` SVG.
  - `fullWidth?: boolean`: adds `col-span-full` so the field spans the whole parent grid.
- **`displayValue`** (computed): returns `EMPTY_VALUE` when `value` is `undefined`, `null` or `''`. Otherwise it returns `String(value)`.
- **Template**:
  - The root is a rounded, bordered card laid out as a grid with the `grid-cols-term` class.
  - The icon tile is `aria-hidden` and renders the icon at size 20 only when `icon` is provided.
  - The label is shown in a `<p>`, and the value sits in a `<div>` with a default `<slot>` whose fallback content is `displayValue`.

## Relationships
- No dependency-graph neighbors are listed, so no interactions with other graph files are documented here.
- Parent detail views are expected to provide the `--detail-accent` CSS variable. The tile gradient and icon color use the `detail-accent` color from it.

## Notes
- `EMPTY_VALUE` comes from `@/infrastructure/utils/formatters.ts` and is the placeholder shown when a value is missing.
- The default slot overrides the displayed value. Slot content is rendered as-is and does not get the `EMPTY_VALUE` fallback.
- `0` is a valid value and renders as `"0"`, because only `undefined`, `null` and `''` count as empty.
- The value container uses `wrap-anywhere`, and the text column uses `min-w-0`, so long values wrap instead of overflowing.
=======
A read-only Vue molecule that detail pages use to render one label/value pair. Each field has an optional icon tile on the left. The tile's color follows the page accent (`--detail-accent`, set by the view).

## Key elements
- **Props**
  - `label` (required string): the field label, shown as small uppercase text.
  - `value` (optional `string | number | null`): the value to display.
  - `icon` (optional `Component`): an icon component, intended to be a `lucide-vue-next` import. It is rendered at size 20 inside an `aria-hidden` accent tile, and it is not a glyph or emoji string.
  - `fullWidth` (optional boolean): adds `col-span-full` so the field spans the whole containing grid.
- **`displayValue`** (computed): returns `EMPTY_VALUE` when `value` is `undefined`, `null` or `''`. Otherwise it returns `String(value)`.
- **Default slot**: replaces the value area. Its fallback content is `displayValue`.

## Relationships
The graph lists no neighbors, so no interactions with other files are documented here. The parent view is expected to define `--detail-accent`, which the icon tile's `detail-accent` Tailwind colors use.

## Notes
- The icon tile is `aria-hidden`, so the icon carries no accessible meaning. The label and value must convey the information.
- The slot fallback only uses `EMPTY_VALUE` for `undefined`, `null` and `''`. The number `0` is displayed as `"0"`.
- The value container uses `wrap-anywhere`, and the text column uses `min-w-0`. Together they let long values wrap instead of overflowing the grid.
>>>>>>> core
