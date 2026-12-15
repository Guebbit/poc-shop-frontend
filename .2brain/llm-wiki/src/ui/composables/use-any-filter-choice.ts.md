---
source: src/ui/composables/use-any-filter-choice.ts
source_sha256: 0abcef7df5ac90c49c4823ff7333ab24086eeb8374554eeb23d5ffdbccc6e6d3
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:24:46.381522+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-any-filter-choice.ts

## Purpose
Provides the mapping between a `v-select` and a store filter field for "All / Any" admin filters. The "any" item's value is `null` on screen. The store's filters object carries `undefined` for the same state. The file exists so this conversion lives in one place instead of being copied across eleven filters.

## Key elements
- `useAnyFilterChoice<T>(get, set)` is the only export. It returns a `WritableComputedRef<T | null>` that a `v-select` can bind with `v-model`.
  - `get` reads the current filter value, and `undefined` is exposed as `null`.
  - `set` receives the chosen value, and `null` is written back as `undefined`.

## Relationships
None. The file imports only `computed` and the `WritableComputedRef` type from `vue`, and the graph shows no neighboring files.

## Notes
- Vuetify uses an item's title as its value when `item-value` resolves to `undefined`. An "any" item written as `{ value: undefined, title: '…' }` would therefore send the translated label to the API. Vuetify returns `null` unchanged, so every filter's "any" item must use `value: null`.
- The module comment cites `getObjectValueByPath` in `node_modules/vuetify/lib/util/helpers.js:20` as the source of this behavior.
- The nullish coalescing is not selective. `get() ?? null` and `choice ?? undefined` only convert `null` and `undefined`, so other falsy values such as `0`, `''` and `false` pass through unchanged.
