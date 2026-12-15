---
source: src/modules/locales/dictionaries.ts
source_sha256: 4d72e9fae0e4ca9f5c0a92ab5f4685194bcd91a021e67054228dde82e28a1eb2
context_sha256: 9a877f067053ebcb78d6af6bb22b47a3064064cca7c108f1d2460bb6d00e02c9
generated_at: 2026-12-14T11:24:14.295136+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/dictionaries.ts

## Purpose
Pure, side-effect-free conversions between the two shapes a translation dictionary travels in. The entries API stores flat rows with dotted keys (e.g. `products.list.title`), while vue-i18n consumes nested dictionaries. This file flattens nested dictionaries into rows on import and expands rows back into a nested dictionary on export. It holds the module's only real logic, so it can be unit-tested without a browser.

## Key elements
- `DictionaryRow`: interface `{ key: string; value: string }` for one flat row.
- `flattenDictionary(dictionary, prefix = '')`: recursively flattens a nested object or array into dotted `DictionaryRow[]`.
  - Arrays flatten to numeric segments (`list.0`, `list.1`).
  - Non-string leaves (null, numbers, booleans) are skipped.
  - `prefix` is internal recursion state.
- `findDuplicateKey(keys)`: returns the first key that appears more than once, or `undefined`. Flattening can produce duplicates, e.g. `{ "a.b": "x", "a": { "b": "y" } }`, and the API's key-to-text map can hold only one value per key.
- `expandEntries(entries)`: rebuilds a nested `TranslationDictionaries` from flat rows, then folds numeric-keyed nodes into arrays so `list.0`/`list.1` round-trips to `['a', 'b']`.
- `setLeaf` (private): writes a leaf without overwriting an existing subtree.
- `foldNumericNodes` (private): recursively turns objects whose keys are all numeric into arrays, sorted numerically.

## Relationships
- Imports the `TranslationDictionaries` type from `@/i18n`.
- Its neighbors in the dependency graph are `EntriesImportDialog.vue`, `LocaleEntries.vue`, `store.ts`, `index.ts`, `scripts/lighthouse/evaluate.ts`, `tests/cross-cutting/module-map.spec.ts` and the unit tests. This page does not list which of them call which function. The file comments describe the import dialog as using the flatten direction and the export as using the expand direction.
- `src/modules/locales/tests/dictionaries.spec.ts` unit-tests these functions.

## Notes
- Key collisions such as `products.list` alongside `products.list.title` are resolved silently: the deeper key wins and the shallower string is dropped. The API refuses such collisions at write time, so `expandEntries` does not throw.
- `findDuplicateKey` expects keys already trimmed the way the API trims them.
- Nested input is expected to look like the bundled `src/locales/*.json` files, so translators can round-trip them.
