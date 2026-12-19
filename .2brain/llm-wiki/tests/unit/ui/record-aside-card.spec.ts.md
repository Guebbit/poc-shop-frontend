---
source: tests/unit/ui/record-aside-card.spec.ts
source_sha256: df248851ac25536fd51175fb8a3b12f86a61babe5100c0fbcd48f45a2b24a8a6
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
<<<<<<< HEAD
generated_at: 2026-12-14T15:11:02.993366+00:00
=======
generated_at: 2026-12-19T06:48:07.141163+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/record-aside-card.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit spec for `RecordAsideCard.vue` (`src/ui/organisms/RecordAsideCard.vue`), the summary card shown beside a detail or edit page. The card holds no record logic, so the tests assert structure only: the `<aside>` root, title and description, ordered field rows, a row's test hook, the icon slot, and the default slot.

## Key elements
- `ROWS`: three `DetailFieldRow` fixtures. `Created` has a value. `Id` has an icon (`Hash` from `lucide-vue-next`) and `test: 'row-id'`. `Updated` has a `null` value.
- `mountCard(fields?, slots = {})`: helper that mounts the card with the props `title: 'Ada'`, `description: 'Admin'`, `accent: 'secondary'` and the given `fields` and slots. It installs the `vuetify` plugin globally.
- Test cases in `describe('RecordAsideCard')`:
  - The root is an `<aside>` that contains the title and description text.
  - One field renders per row, in order, with label text for Created, Id and Updated.
  - A row's `test` value becomes a `data-test` attribute on its field (`[data-test=row-id]` contains `abc`).
  - The `icon` slot content replaces the default tile icon.
  - Default-slot content appears after the rows (`Updated` comes before the slot in the HTML).
  - An empty `fields` array produces no field rows.

## Relationships
No graph neighbors are recorded for this file. It mounts the card with the shared Vuetify instance from `@/ui/vuetify` and imports the `DetailFieldRow` type for its fixtures. It also depends on `@vue/test-utils`, `vitest` and `lucide-vue-next`.

## Notes
- Field rows are located with the selector `aside > .grid-cols-term:not(.v-card)`. This relies on the rows' layout class and excludes the title card, which is also a `.v-card`. A change to that class or markup would break the order and empty-state tests.
- The "no rows" test passes `[]` and expects zero field elements. The title card is not counted.
- The order check compares string positions in the rendered HTML, not DOM order.
=======
Vitest unit spec for `RecordAsideCard.vue` (`src/ui/organisms/RecordAsideCard.vue`), the summary card shown beside a detail or edit page. The card holds no record logic, so the tests check structure only: root element, title tile, row rendering and order, test hooks, and slots.

## Key elements
- `ROWS`: fixture of three `DetailFieldRow` entries (`Created`, `Id`, `Updated`). The `Id` row has an icon (`Hash` from `lucide-vue-next`) and a `test: 'row-id'` hook. The `Updated` row has a `null` value.
- `mountCard(fields?, slots = {})`: helper that mounts the card with the props `title: 'Ada'`, `description: 'Admin'`, `accent: 'secondary'` and the given `fields` and `slots`. It installs the `vuetify` plugin.
- Test cases in `describe('RecordAsideCard')`:
  - The root is an `<aside>` and contains the title and description text.
  - One field renders per row, in order, with the label text. Fields are selected with `aside > .grid-cols-term:not(.v-card)`.
  - A row's `test` value becomes a `data-test` attribute on its field, and the field contains the row value (`abc`).
  - The `icon` slot replaces the default tile icon.
  - Default-slot content renders after the rows. The test checks that `Updated` appears before the slot's HTML.
  - An empty `fields` array renders no field elements.

## Relationships
- The dependency graph lists no neighbors for this file.
- It imports the component under test, the `DetailFieldRow` type and the shared Vuetify instance through the `@/ui` alias. None of these appear as graph neighbors.

## Notes
- The field selector relies on the CSS class `grid-cols-term`. It excludes `.v-card`, which suggests the title tile also carries that class. Renaming the class would break the row-count tests.
- `mountCard()` is called with no `fields` for the title and icon-slot tests, so `fields` is optional.
>>>>>>> core
