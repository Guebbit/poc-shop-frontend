---
source: src/modules/antibot/index.ts
source_sha256: 3bce88faf89736de469141cdc3d5ad02c528cd255cb2b4cc65948e2015412632
context_sha256: bb0d21582cd0f4453323ac86a8a9020153a3ca936bc06f6ebb57828fa7da1d4b
generated_at: 2026-12-14T10:42:24.589624+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/index.ts

## Purpose
Public barrel for the `antibot` module. It defines the single import surface that sibling modules may use, so they don't reach into the module's internals or copy its logic.

## Key elements
- `HumanCheck`: re-export of the default export of `src/modules/antibot/components/HumanCheck.vue`.
- `TurnstileStorageNote`: re-export of the default export of `src/modules/antibot/components/TurnstileStorageNote.vue`.
- `export * from './challenge'`: everything exported by `src/modules/antibot/challenge.ts`.
- `export * from './config'`: everything exported by `src/modules/antibot/config.ts`.

## Relationships
- `src/modules/antibot/components/HumanCheck.vue` and `src/modules/antibot/components/TurnstileStorageNote.vue` are exposed as named components.
- `src/modules/antibot/challenge.ts` and `src/modules/antibot/config.ts` are re-exported in full, so any new export added to either file becomes public automatically.

## Notes
- Unused exports are allowed on purpose. An export nobody imports yet costs nothing, and a missing one makes the next author copy the logic.
- Deliberately not published:
  - views, routes and the manifest
  - `response-schemas.ts` and locales
  - `schemas.ts`, unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The rule behind this is documented in `docs/understand/strategic-ddd.md` §5.
