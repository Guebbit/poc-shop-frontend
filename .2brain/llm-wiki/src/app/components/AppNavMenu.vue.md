---
source: src/app/components/AppNavMenu.vue
source_sha256: 79e1a3a726b85c4e7e88520755c64bebd5c852a639a4129fbaf84944ed6d267a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:50:18.388280+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppNavMenu.vue

## Purpose
A generic dropdown-menu shell built around `AppNavIconButton`. It renders a list of `AppNavItem`s as an accessible `role="menu"` behind a single icon-button activator. It is used for both the account menu and the admin menu, so they share one keyboard and ARIA contract.

## Key elements
- **Props**
  - `items` (`AppNavItem[]`) and `label` are required. `items` are rendered as `menuitem`s in order. `label` is the translated name, used as tooltip, accessible name and the list's `aria-label`.
  - `icon` is a required `Component`, shown on the activator unless `avatar` is set.
  - `description` is optional. It is folded into the activator's accessible name and shown as a heading inside the menu.
  - `badge` is an optional count shown on the activator. Its label comes from `t('navigation.badge-items', badge)`.
  - `avatar`, `avatarUrl` and `avatarThumbnailUrl` show the visitor's picture instead of `icon`. They are meant for the account menu only, and the URLs are only read when `avatar` is set.
  - `dataTest` is forwarded to the activator as `data-test`.
  - `tour` is forwarded to the activator as `data-tour`.
- **`#after` slot**: placed at the end of the list, for non-page actions such as logout.
- **`menuOpen`** (ref): bound to `v-menu` with `v-model`.
- **`listElement`** (ref): the rendered `v-list`.
- **`focusFirstItemOnOpen`**: runs on `v-menu`'s `after-enter` event. It implements the WAI-ARIA menu-button pattern.
  - It does nothing if the menu is no longer open, or if focus is already inside the list.
  - Otherwise it focuses the first `[role="menuitem"]`.
  - It is a fallback for when `v-menu`'s own `focusChild()` ran while the content was still `visibility: hidden`.
- **Template**
  - `v-menu` is placed at `bottom end`. Its activator slot renders `AppNavIconButton` with the props above.
  - The list is a `v-list` with `role="menu"`.
  - Each item is a `v-list-item` with `role="menuitem"`. It uses `item.to`, an optional `item.icon` in the prepend slot, a capitalized `item.title`, and an inline `v-badge` when `item.badge` is set.
  - A `v-list-subheader` is shown for `description`.
  - Another `v-list-subheader` is shown for `item.group`, once above the first item of each consecutive run that shares a group.

## Relationships
- The dependency graph lists no neighbors for this file.
- Renders `AppNavIconButton` as the activator, spreading the `v-menu` activator props onto it with `v-bind`.
- Uses the `AppNavItem` type for `items`.
- Uses `vue-i18n`'s `useI18n` for badge labels.
- Relies on Vuetify components (`v-menu`, `v-list`, `v-list-item`, `v-list-subheader`, `v-badge`).

## Notes
- Both subheaders (the description and the group headings) are `aria-hidden="true"`, because a heading is not a permitted child of `role="menu"`. The description is already part of the activator's name.
- Group headings key off `items[index - 1]?.group`, so items with the same group must be adjacent. Otherwise the heading repeats.
- Items are keyed by `item.name`, so names must be unique.
- Arrow-key navigation, opening on ArrowDown, and Escape-to-close with focus returned to the activator come from Vuetify's `v-menu`. They are not implemented here.
