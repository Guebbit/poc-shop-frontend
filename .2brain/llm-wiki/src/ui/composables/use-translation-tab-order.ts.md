---
source: src/ui/composables/use-translation-tab-order.ts
source_sha256: c8cf1dd38e0bcf0ef8be87ce9ee2a186c8fb0403a702718a1c9e5c1ba3f5bf0e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:27:05.639304+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-translation-tab-order.ts

## Purpose
Provides a Vue composable that derives the ordered list of open language tabs for a per-locale translation record. Several per-locale translation screens read different records (`form.translations`, `drafts`) but need the same ordering. This file keeps that logic in one place.

## Key elements
- **`useTranslationTabOrder(translations, fallbackTag)`** is the only export. It returns a `ComputedRef<string[]>`.
  - `translations` is a `MaybeRefOrGetter<Record<string, unknown>>`. It maps a locale tag to its content, or to `null` for a tab marked for removal.
  - `fallbackTag` is a `MaybeRefOrGetter<string | undefined>`. It is the deployment's fallback locale tag, once known.
  - The result contains every key whose value is not `null`. If the fallback tag is one of those keys, it is moved to the front. Otherwise the keys keep their original order.

## Relationships
The dependency graph shows no neighbors. Its only import is `computed`, `toValue` and related types from `vue`.

## Notes
- The composable never adds a missing fallback. If the fallback has no entry in the record, no fallback tab appears. A screen that wants an always-open fallback tab must seed the record itself.
- Not creating the fallback tab means a locale fetch that finishes before the entity's own data can't produce an empty tab.
- Only `null` values are filtered out. Other falsy values, such as empty strings, keep their tab open.
- If `fallbackTag` is `undefined` or empty, the key order is unchanged.
