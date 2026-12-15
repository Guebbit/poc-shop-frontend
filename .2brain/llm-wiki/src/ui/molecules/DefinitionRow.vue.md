---
source: src/ui/molecules/DefinitionRow.vue
source_sha256: b816f95b517227fb494aeb4fb2d3b0ee1f6daf9e8ecfb408e65d1a8971a916d0
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:27:47.580373+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/DefinitionRow.vue

## Purpose
A single label/value row for a `<dl>`. It is a dense, underlined row meant for panels that list many facts at once. `ItemDetailField` is the alternative: a bordered tile with an icon, used on detail pages. The value is passed as a slot, so callers can colour or wrap it without this component needing to know why.

## Key elements
- **`label` prop** (`string`, required): the label text, rendered in the `<dt>`. It must already be translated, because the component does no i18n.
- **Default slot**: the value, rendered in the `<dd>`.
- **Template**: a flex `<div>` with `justify-between`, `gap-4`, a faint bottom border (`border-on-surface/10`) and `py-1`.
  - The `<dt>` uses `opacity-muted`.
  - The `<dd>` is right-aligned and `font-medium`, with `min-w-0` and `wrap-anywhere` so long values wrap instead of overflowing.

## Relationships
No graph neighbors. The file has no imports and no known dependents in the provided graph. It refers in a comment to `ItemDetailField` as the alternative component.

## Notes
- Each row wraps `<dt>` and `<dd>` in a `<div>`, so the parent element should be a `<dl>`.
- Styling is Tailwind utility classes only. The component has no logic and no state.
