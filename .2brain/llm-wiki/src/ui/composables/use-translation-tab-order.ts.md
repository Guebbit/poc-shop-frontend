---
source: src/ui/composables/use-translation-tab-order.ts
source_sha256: c8cf1dd38e0bcf0ef8be87ce9ee2a186c8fb0403a702718a1c9e5c1ba3f5bf0e
context_sha256: 9cb42be5e0ea0b3a00fcd953dde022d5081fdb36028e83828251dd69889124ea
generated_at: 2026-12-19T11:56:28.186828+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-translation-tab-order.ts

## Purpose
A Vue composable that derives the ordered list of open language tabs for per-locale translation screens. Several screens read different records (`form.translations`, `drafts`) but need the same ordering, so the logic lives here.

## Key elements
- `useTranslationTabOrder(translations, fallbackTag)` is the only export. It returns a `ComputedRef<string[]>`.
  - `translations` is a `MaybeRefOrGetter<Record<string, unknown>>`. It maps a locale tag to its content, or to `null` for a tab marked for removal.
  - `fallbackTag` is a `MaybeRefOrGetter<string | undefined>`, the deployment's fallback locale tag once it is known.
  - The result contains every key whose value is not `null`. If the fallback tag is one of those keys, it is moved to the front. The other keys keep their original order.

## Relationships
- The graph lists `scripts/mutation/ci/merge.ts` as a neighbor. Nothing in this file's content references it, so no direct interaction is visible here.

## Notes
- The composable never creates a fallback entry. If the fallback has no entry in the record, no fallback tab appears. A screen that wants an always-open fallback tab has to seed the record itself. This stops a locale fetch that finishes before the entity's own data from producing a tab with nothing behind it.
- Only `null` values are filtered out. `undefined` or empty values still count as present, because the check is `record[tag] !== null`.
- Both arguments are read with `toValue` inside the `computed`. Refs, getters and plain values therefore all work, and the result is reactive to whichever of them are reactive.
