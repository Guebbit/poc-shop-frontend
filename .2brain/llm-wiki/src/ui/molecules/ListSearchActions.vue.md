---
source: src/ui/molecules/ListSearchActions.vue
source_sha256: 0f6fa9f0c4bbd55faf2bcf2550ce34c2ad15581e37bae9c78db27a9f197e796d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:29:09.170829+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/ListSearchActions.vue

## Purpose
The button row that closes every admin list's filter form. It renders a Search submit button and a Reset button, plus a default slot for page-specific additions such as a spacer with a Create link, or an Export button.

## Key elements
- **Props**
  - `loading?: boolean`: while true, Search shows its spinner and Reset is disabled. Lists that stay interactive while loading omit it.
  - `hookPrefix?: string`: namespaces the test hooks. Without it they are `search-submit` and `search-reset`. With it they become `<hookPrefix>-search-submit` and `<hookPrefix>-search-reset`.
- **Emits**
  - `reset`: fired when the Reset button is clicked.
- **`hook(name)`**: local helper that prepends `hookPrefix-` to a hook name when a prefix is set.
- **Template**
  - A flex-wrap row (`mt-4 flex flex-wrap items-center gap-2`) with a primary `v-btn type="submit"` carrying a lucide `Search` icon.
  - A tonal Reset `v-btn`.
  - A default `<slot />` after the buttons.
- **Labels**: come from `t('generic.search')` and `t('generic.reset')` via `vue-i18n`.

## Relationships
No graph neighbors. It uses `vue-i18n`, `lucide-vue-next` and Vuetify's `v-btn` as external dependencies. It is meant to sit inside a parent `<form>`.

## Notes
- Search does not emit an event. It is a native `type="submit"` button, so it submits the enclosing `<form>`. The form's own `@submit.prevent` remains the single place a search starts, so the component must be placed inside a form.
- Reset only emits `reset`. The parent is responsible for clearing the filters.
- Use `hookPrefix` when two rows share a page (for example tabbed lists), so their `data-test` attributes stay unique.
