---
source: src/modules/products/tests/translation-tab-errors.spec.ts
source_sha256: 41c6d26f4456f9c070462528fcbdd248ca6f099f973a1b905345a47aa889ac8e
context_sha256: b25ef9aae074ca877321320db541d5f39ab1640530cc9137b61c170f259bb8ba
generated_at: 2026-12-14T12:30:50.790421+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/translation-tab-errors.spec.ts

## Purpose
Vitest spec for `translation-tab-errors.ts`, which computes the per-locale error counts that a product form's language tabs show as badges. It pins the edge cases of the shared bucketing function and of the two wrappers that feed it, one for Zod errors and one for server rejections.

## Key elements
- **`describe('translationTabErrorCounts')`** covers the flat-issue bucketer:
  - Issues with paths like `['translations', <locale>, ...]` are counted per locale.
  - Issues with no locale are ignored: top-level fields like `['price']`, an empty path, and a bare `['translations']`.
  - An empty issue list gives `{}`.
- **`describe('translationTabErrorCountsFromZodError')`** checks that a `ZodError`'s own issues go through the same bucketing rule.
- **`describe('translationTabErrorCountsFromServerError')`** takes `(error, defaultLocale)` and covers these cases:
  - Errors are found in three envelope shapes: `error.errors`, `error.data.errors`, and `error.response.data.errors` (axios-style).
  - Each item's locale comes from `details.field` strings like `translations.it.title`.
  - Fields outside `translations.*` (e.g. `price`) are ignored.
  - Items with no `details`, or with a non-string `details.field`, are ignored.
  - A top-level `title` or `description` field counts against the default locale's tab. With `'en'` as the default, two such items plus one `translations.it.title` give `{ en: 2, it: 1 }`.
  - Rejections with no errors array (an `Error`, a string, `null`) give `{}`.

## Relationships
Imports `translationTabErrorCounts`, `translationTabErrorCountsFromZodError` and `translationTabErrorCountsFromServerError` from `../translation-tab-errors` (`src/modules/products/translation-tab-errors.ts`). This is the only module under test. It also uses `ZodError` from `zod` to build input.

## Notes
- The tests use plain object literals for server errors, so they don't depend on any HTTP client.
- The header comment says the bucketer is the one both the Zod and server-error paths funnel into.
