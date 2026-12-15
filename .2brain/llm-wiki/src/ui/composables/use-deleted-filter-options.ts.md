---
source: src/ui/composables/use-deleted-filter-options.ts
source_sha256: a864c327a4380a34432a451ca12341d40ec279fb7ee95ffcf01562fc82603077
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:25:10.242770+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-deleted-filter-options.ts

## Purpose
Provides the shared "Deleted" filter for admin lists whose records can be soft-deleted (products, users, orders). It defines the three values of the API's `deleted` search filter (`exclude`, `include`, `only`), the localized select options for them, and a wrapper that keeps the default `exclude` out of the URL.

## Key elements
- `DeletedFilter`: the type `'exclude' | 'include' | 'only'`. It is declared locally rather than imported from the API contract. Each list passes the value to its own contract-typed calls, so any drift fails `vue-tsc` there.
- `DeletedFilterOption`: the option shape, `{ value: DeletedFilter; label: string }`.
- `useDeletedFilterOptions()`: returns a `ComputedRef<DeletedFilterOption[]>` to bind to a `v-select`'s `:items`. Labels come from `vue-i18n` (`generic.filter-deleted-live`, `generic.filter-deleted-include`, `generic.filter-deleted-only`) and update when the locale changes.
- `useDeletedFilterChoice(get, set)`: returns a `WritableComputedRef<DeletedFilter>` for a `v-select` to `v-model` onto.
  - Reading returns `get() ?? 'exclude'`.
  - Writing `exclude` calls `set(undefined)`. Any other choice is passed through.

## Relationships
The graph shows no neighbors. The file imports only `vue` (`computed` and the ref types) and `vue-i18n` (`useI18n`). Its doc comments say the product, user and order lists use it, but those consumers are not visible here.

## Notes
- Use the two composables together. The select shows `exclude` while the store's filter is `undefined`, so the API default never appears in the URL.
- `useDeletedFilterOptions` calls `useI18n()`, so it must run inside a component `setup` (or an equivalent i18n-aware context).
