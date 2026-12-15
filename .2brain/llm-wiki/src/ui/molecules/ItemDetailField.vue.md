---
source: src/ui/molecules/ItemDetailField.vue
generated_at: 2026-12-14T13:28:21.917985+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/ItemDetailField.vue

## Purpose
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
