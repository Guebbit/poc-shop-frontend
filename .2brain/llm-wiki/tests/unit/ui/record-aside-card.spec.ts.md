---
source: tests/unit/ui/record-aside-card.spec.ts
generated_at: 2026-12-19T12:33:37.024253+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/record-aside-card.spec.ts

## Purpose
Vitest unit spec for `RecordAsideCard.vue`, the summary card shown beside a detail or edit page. The component holds no record logic, so the tests check structure only: the root element, the title tile, field rows, a row's test hook, and the two slots.

## Key elements
- `ROWS`: three `DetailFieldRow` fixtures (`Created`, `Id`, `Updated`). The middle row has an `icon` (lucide `Hash`) and a `test` hook (`row-id`). The last row has a `null` value.
- `mountCard(fields?, slots = {})`: mounts `RecordAsideCard` with the props `title: 'Ada'`, `description: 'Admin'` and `accent: 'secondary'`. It passes the given `fields` and `slots`, and installs the Vuetify plugin from `@/ui/vuetify`.
- Test cases in `describe('RecordAsideCard')`:
  - The root is an `<aside>` and contains the title and description text.
  - One field renders per row, in order, with label text. Fields are selected with `aside > .grid-cols-term:not(.v-card)`.
  - A row's `test` value becomes a `data-test` attribute on its field, and the field contains the row's value.
  - The `icon` slot replaces the default tile icon.
  - Default-slot content renders after the rows. The test compares the HTML positions of `Updated` and the slot marker.
  - An empty `fields` array renders no field elements. The card itself still renders.

## Relationships
- The graph lists no neighbors for this file, so it has no tracked dependency-graph interactions.
- The spec imports the component under test (`RecordAsideCard.vue`), the `DetailFieldRow` type, and the shared Vuetify instance, which it installs as a global plugin. None of these are listed as graph neighbors.

## Notes
- Field rows are located by CSS classes (`.grid-cols-term`, excluding `.v-card`). A change to the component's layout classes would break the row-count and ordering tests.
- Tests that pass no rows pass `undefined` as `fields`, so the component must handle the prop being absent.
