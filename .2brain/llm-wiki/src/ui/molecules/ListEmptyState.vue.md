---
source: src/ui/molecules/ListEmptyState.vue
source_sha256: 599c174556163425e6fd5e860bd03b6266fae3aee1ad96bf882cd4eb299b37a5
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:28:55.917484+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/ListEmptyState.vue

## Purpose
The shared empty state shown by any list that has no rows. It renders a title, a 64px secondary-coloured icon and an optional actions area. The component owns the icon's styling, so individual lists don't repeat it.

## Key elements
- **Props**
  - `title: string`: the headline, already translated.
  - `icon: Component`: an icon component, typically a `lucide-vue-next` import. It is drawn decoratively above the title.
- **Slot `actions`** (optional): buttons shown under the title for what the user can do next. The slot is only rendered when the caller provides it.
- **Template**: wraps Vuetify's `<v-empty-state>` and passes `title` to it. The icon goes in the `#media` slot as a dynamic `<component>` with `size=64`, class `text-secondary` and `aria-hidden="true"`.

## Relationships
No graph neighbors. The only dependencies visible in the file are Vue's `Component` type and the globally resolved Vuetify `v-empty-state`.

## Notes
- Other attributes, such as `text` and `data-test`, fall through to the underlying Vuetify empty state.
- The icon is hidden from assistive technology (`aria-hidden`), so the `title` has to carry the meaning.
- The `#actions` template is guarded by `$slots.actions`, so Vuetify's actions area is not rendered when no actions are passed.
