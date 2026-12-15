---
source: src/ui/organisms/TranslationTabs.vue
source_sha256: 6a1ec42bf3867737d861aae68951d4cd4a74f07be5fbb83e5f9d28df5c009e39
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:32:34.940494+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/TranslationTabs.vue

## Purpose
The shared per-locale tab bar used by the product create/edit forms and the generic entity-translations screen. It shows one tab per open locale and an optional error badge on each tab. It also has an "add language" picker and a single remove button that acts on the active tab. It is presentational only. The caller owns the per-locale data and its ordering (see `useTranslationTabOrder`).

## Key elements
- **`TranslationTabLocale`** (exported interface): `tag`, `nativeName`, `direction` (`'ltr' | 'rtl'`) and optional `active`. `active: false` marks a draft language. Absent means live.
- **Props**
  - `locales`: every locale the caller may write into.
  - `openTags`: the locales that have a tab, in display order, with the fallback expected first.
  - `fallbackTag`: optional. The remove button is hidden when this tab is active.
  - `errorCounts`: optional, defaults to `{}`. A positive count shows an error badge on that tab.
- **`v-model`** (`activeTab`, required): the active tab tag, owned by the caller.
- **Emits**: `add(tag)` when a language is picked, and `remove(tag)` when the remove button is clicked.
- **`openLocales`** (computed): maps `openTags` to locale rows. It falls back to the bare tag as the name, with `ltr`, when the locale isn't in `locales` yet, for example while `GET /locales` is loading.
- **`closedLocales`** (computed): locales with no open tab, as items for the add select. Draft ones get a title from `translation-tabs.draft-title`.
- **`activeLocale`** (computed): the active tab's row, used for the remove button and the draft hint.
- **`handlePick`**: emits `add` for a non-null pick, then resets `addSelection` to `null` so the select acts as a one-shot action.
- **Template**
  - `v-tabs` with a `v-tab` per open locale. Each tab has a `v-badge`, a `dir`-aware label and a "draft" chip.
  - A draft hint paragraph, shown when the active locale is a draft.
  - A `v-btn` with an X icon to remove the active tab.
  - A `v-select` with a Plus icon to add a language. It only renders when `closedLocales` is non-empty.

## Relationships
This file has no graph neighbors. Its imports (`vue-i18n` for its `translation-tabs.*` strings, `lucide-vue-next` for the `Plus` and `X` icons, and a touch-friendly-size composable for the remove button's size) are not tracked as dependencies in the graph. Callers are expected to render matching panels for its tabs. Each tab sets `id="translation-tab-<tag>"` and `aria-controls="translation-panel-<tag>"`. The panels should be `v-tabs-window-item` elements with `role="tabpanel"` and `aria-labelledby`.

## Notes
- The remove button is deliberately outside `<v-tabs>`. Axe's `nested-interactive` flags a focusable control inside a `role="tab"`. A sibling button inside `role="tablist"` fails `aria-required-children`. Placing it outside is the only shape that passes both.
- Panels should be a `v-tabs-window`, not a `v-window`. A plain window swipes on a horizontal drag, which changed the language while the user was dragging in a text field.
- The remove button is hidden for the fallback locale because sending `null` for that slot returns a 422.
- The remove button is sized 28 px with a mouse and 44 px below `sm`. It is not `x-small`: at about 20 px it would be under the WCAG 2.5.8 24 px minimum target size.
- `activeLocale` is `undefined` until the first tab settles, so the remove button and draft hint don't render until then.
