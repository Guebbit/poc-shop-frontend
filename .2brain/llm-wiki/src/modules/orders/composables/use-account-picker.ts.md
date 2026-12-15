---
source: src/modules/orders/composables/use-account-picker.ts
source_sha256: 199a7e0abb8ded693c7908235b158d9cca74fec07329216e5b0a8b3d3288a8b7
context_sha256: e7cc2ead784f202b32f9aa64265e3e55514199c55cf3667fbc457a588bd08451
generated_at: 2026-12-14T11:52:02.945259+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/composables/use-account-picker.ts

## Purpose
Vue composable that powers the buyer picker on the "New order" form. It provides debounced, search-as-you-type account options from `POST /users/search` (via `searchUsers`). Nothing is requested until `search` is called, so only a viewer who may read users should start it.

## Key elements
- **`AccountOption`** (interface): one `v-autocomplete` item with `value` (account id), `title` (`"username (email)"`) and `email` (used to prefill the order's email).
- **`useAccountPicker()`**: the composable. It returns `{ query, options, search, pick }`:
  - `query`: ref holding the typed text. Bind it to `v-autocomplete`'s `search`.
  - `options`: computed list for `:items`. It is the last search results, with the pinned account prepended if the results no longer include it.
  - `search(text)`: stores `text` in `query` and calls a debounced search.
  - `pick(id)`: pins the option matching `id` and returns its email. A falsy id clears the pin and returns `undefined`.
- **Constants**: `PAGE_SIZE = 20` results per search and `DEBOUNCE_MS = 300`.

## Relationships
- Calls `searchUsers` from `@api`, passing `{ text, pageSize }`. An empty text is sent as `undefined`.
- **`src/modules/orders/views/OrderCreate.vue`** and **`src/modules/orders/views/HeldAccounts.vue`** are its neighbors in the graph. Both are views in the same module, so they are presumably the consumers that bind the returned values to an account picker.
- **`src/modules/orders/tests/use-account-picker.spec.ts`** is the spec file for this composable.
- The module comment says the debounce follows `inventory`'s product picker.

## Notes
- `pick` exists because Vuetify writes the picked title into the search text. That triggers a new search, and the results may drop the picked account. Pinning keeps it listed so the field still shows its title.
- `pick` looks the id up in `options`, so it only finds accounts currently listed or already pinned.
- A failed search is swallowed (`.catch(() => undefined)`). The previous options stay visible, because the picker has no error slot and the order's own submit surfaces real problems.
- Search results replace `found` wholesale. Only the pinned account persists across searches.
