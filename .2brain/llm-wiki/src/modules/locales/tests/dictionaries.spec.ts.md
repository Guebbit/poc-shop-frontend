---
source: src/modules/locales/tests/dictionaries.spec.ts
source_sha256: b1a15dc72786ee3010a0e847a466a7dcc8d1324756eb9f2763ae519d76817f4e
context_sha256: 8074c52bfb5670a87b23a593ab88acfcff892b6af1107c0b87ab1accf4c586ae
generated_at: 2026-12-14T11:26:14.817148+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/dictionaries.spec.ts

## Purpose
Vitest unit tests for the pure dictionary conversion helpers in `src/modules/locales/dictionaries.ts`. They run against plain fixtures, with no store and no transport. This is where the edge cases live: arrays folding to numeric keys and back, deep nesting, and key collisions.

## Key elements
- **`flattenDictionary` tests**
  - Nested objects become dotted `{ key, value }` rows.
  - Arrays become numeric segments (`faq.0`, `faq.1`).
  - An empty dictionary gives `[]`.
  - Null and non-string leaves are skipped without throwing.
- **`findDuplicateKey` tests**
  - It returns the repeated key from a flattened dictionary. For example, `{ 'a.b': 'x', a: { b: 'y' } }` yields `'a.b'`.
  - It returns nothing (asserted with `toBeUndefined`) when all keys are unique.
- **`expandEntries` tests**
  - Dotted rows rebuild the nested tree.
  - Nodes whose keys are all numeric fold back into arrays.
  - Numeric segments sort numerically, so `2` comes before `10`.
  - A node with mixed numeric and named keys stays an object.
  - On a collision, the deeper key wins (`products.list.title` beats `products.list`), whatever the insertion order.
  - A realistic dictionary round-trips through `expandEntries(flattenDictionary(d))` unchanged.

## Relationships
- Imports `flattenDictionary`, `expandEntries` and `findDuplicateKey` from `src/modules/locales/dictionaries.ts`. That is the only module under test.

## Notes
- The deeper-key-wins test covers input the API "should have refused". It checks that the outcome does not depend on row order.
- Arrays are flattened to numeric keys because the static pages keep lists in them. The round-trip test covers this with `static-pages.faq`.
