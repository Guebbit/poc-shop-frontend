---
source: src/modules/locales/index.ts
source_sha256: 8dac004f9fc76999e717a0b838ab1094b54a5040ee67edb35d190b9ca264014b
context_sha256: 2d551a0a07b95c305530723aefb09734da1ad11f11fd1c15655d2b6cb0dd90f5
generated_at: 2026-12-14T11:24:45.626773+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/index.ts

## Purpose
Public barrel for the `locales` module. It lists everything a sibling module may import from `locales`, so consumers use this entry point and not deep paths. Unused exports are allowed on purpose, because a missing export makes the next author copy the logic.

## Key elements
- `export * from './domain/enums'` and `export * from './domain'`: domain enums and the domain public surface.
- `export * from './dictionaries'`: dictionary-related exports.
- `export * from './store'`: the module's store.
- `export * from './composables/use-cell-saves'`, `use-dictionary-aggregation` and `use-dictionary-cell-editor`: the three composables.
- `EntriesImportDialog`, `EntryFormDialog`, `LanguageFormDialog`: the default exports of the matching `.vue` components in `components/`, re-exported as named exports.

## Relationships
Every neighbor is a direct re-export target:
- `src/modules/locales/domain/enums.ts` and `src/modules/locales/domain/index.ts`
- `src/modules/locales/dictionaries.ts`
- `src/modules/locales/store.ts`
- `src/modules/locales/composables/use-cell-saves.ts`, `src/modules/locales/composables/use-dictionary-aggregation.ts` and `src/modules/locales/composables/use-dictionary-cell-editor.ts`
- `src/modules/locales/components/EntriesImportDialog.vue`, `src/modules/locales/components/EntryFormDialog.vue` and `src/modules/locales/components/LanguageFormDialog.vue`

The file has no logic of its own.

## Notes
- Deliberately not published: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also left out unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The rule behind the barrel is documented in `docs/understand/strategic-ddd.md` §5.
- Because the barrel uses `export *`, a name exported from two of these files would conflict.
