---
source: src/ui/molecules/ItemDetailField.vue
source_sha256: a5264694143fbb43cc23f9514a415b2f230d534bc914bef7ea9454372517bd34
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:56:58.796333+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/ItemDetailField.vue

## Purpose
A read-only Vue component that detail pages use to render one label/value pair. Each field shows an icon tile beside the label and value. The tile's color follows the page accent (`--detail-accent`), which the parent view sets.

## Key elements
- **Props**
  - `label: string`: the field label, shown as small uppercase text.
  - `value?: string | number | null`: the value to render.
  - `icon?: Component`: an icon component, expected to be a `lucide-vue-next` import. It is rendered at size 20 inside the accent tile, and the tile is `aria-hidden`. A glyph or emoji string is deliberately not supported.
  - `fullWidth?: boolean`: adds `col-span-full` so the field spans its containing grid.
- **`displayValue`** (computed): returns `String(value)`. It returns `EMPTY_VALUE` when `value` is `undefined`, `null` or `''`.
- **Default slot**: replaces the value area. Its fallback content is `displayValue`, so callers can supply custom markup instead of plain text.
- **Template**: a bordered, rounded card laid out as a `grid-cols-term` grid. The icon tile sits on the left. The label and value sit on the right in a `min-w-0` container, and the value wraps with `wrap-anywhere`.

## Relationships
- It has no dependency-graph neighbors, so it is a self-contained leaf component.
- It relies on the parent detail view defining `--detail-accent`, which supplies the `detail-accent` color classes on the icon tile.

## Notes
- The fallback only applies to the default slot content. If a slot is provided, the empty-value handling is bypassed.
- The value `0` is rendered as `"0"`, not as empty, because only `undefined`, `null` and `''` count as empty.
- If no `icon` is passed, the tile is still rendered, but it is empty.
