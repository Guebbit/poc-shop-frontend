---
source: src/ui/organisms/RecordAsideCard.vue
source_sha256: ffa18cdaf351760c4b07841941fadf5e471e57a5100702e6501de426ac8dea26
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:32:01.324826+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/RecordAsideCard.vue

## Purpose
The right-hand summary card of a detail or edit page. It shows an accent tile with the record's title and description, then one labelled row per entry in `fields`, then any extra content from the default slot. It knows nothing about the record. Labels and values arrive already translated and formatted, so any module can use it.

## Key elements
- **Props**
  - `title` (string, required): the tile's title.
  - `description` (string, required): the tile's body text.
  - `accent?` (`ThemeAccent`): theme accent of the icon tile. `CardInfo` defaults it to `primary`.
  - `fields?` (`DetailFieldRow[]`): the labelled rows under the tile, rendered in order.
- **Slots**
  - `icon`: the icon inside the accent tile. `CardInfo` falls back to its own icon when this is absent.
  - `default`: content rendered after the rows.
- **Template**
  - The root is `CardDetail` rendered `as="aside"`, with `flex flex-col gap-4`.
  - Inside it are a `CardInfo` tile, then one `ItemDetailField` per row, then the default slot.

## Relationships
None. The dependency graph lists no neighbors for this file.

## Notes
- Rows are keyed by `row.label`, so labels within `fields` should be unique.
- The `icon` slot is forwarded to the inner tile only when the caller supplies it (`v-if="$slots.icon"`). Otherwise the tile's default icon is used.
- A row's `test` value becomes the `data-test` attribute on its rendered row.
