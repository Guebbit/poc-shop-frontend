---
source: src/modules/locales/domain/index.ts
source_sha256: e92418f1944ba10a18afa261a3791b58c6787f5deeb4a301fa65cebf91375428
context_sha256: c404db9c75564e37387bee0737347432efa39376ad9721bc89932fec92851d04
generated_at: 2026-12-14T11:24:25.497987+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/domain/index.ts

## Purpose
Public entry point (barrel) for the locales module's domain layer. The module doc comment states this layer holds pure rules and is lint-guaranteed to be free of Vue, Pinia, axios and every tier. This file only re-exports from `./translation-drafts`.

## Key elements
- `toUpdateEntityTranslationsBody`: re-exported function from `./translation-drafts`. Its name suggests it builds an update-translations request body, but the implementation isn't visible here.
- `TranslationDrafts`: re-exported type from `./translation-drafts`.

## Relationships
- `src/modules/locales/domain/translation-drafts.ts`: the source of both re-exports and the only file this barrel depends on.
- `src/modules/locales/index.ts`: a graph neighbor and the likely consumer of this barrel, which exposes the domain API to the rest of the module.
- `src/modules/locales/tests/translation-drafts.spec.ts` and `src/modules/locales/views/EntityTranslations.vue`: related through the dependency graph, so they probably use these exports. Neither is imported here.

## Notes
- This file contains no logic. Add new domain exports here explicitly so the layer's public surface stays in one place.
- Domain code must not import Vue, Pinia, axios or any tier. The lint rule enforces this, per the module doc comment.
- Further background is referenced in `docs/understand/domain-layer.md`.
