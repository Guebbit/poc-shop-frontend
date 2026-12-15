---
source: src/modules/stock-alerts/index.ts
source_sha256: bf708e58fe7c55b60d3c94eeaf1acc1b421b3487014fefc437761428e698a8de
context_sha256: 7c9e4b2f38792aaf763ba517fc109a9d5b39a4cad663e1884f9d03fbeb3ca9ed
generated_at: 2026-12-14T12:55:59.668064+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/index.ts

## Purpose
Public barrel for the stock-alerts module. It lists everything a sibling module may import from stock-alerts, so other modules depend on this one entry point rather than on internal files.

## Key elements
- `export * from './store'`: re-exports everything the module's store exposes.
- `NotifyMeButton`: the default export of `src/modules/stock-alerts/components/NotifyMeButton.vue`, re-exported under a named export.

## Relationships
- `src/modules/stock-alerts/store.ts`: re-exported wholesale. Whatever the store exports is public API.
- `src/modules/stock-alerts/components/NotifyMeButton.vue`: its default export is re-exported as the named `NotifyMeButton`.

## Notes
- Unused exports are allowed on purpose. An unused export costs nothing, and a missing one makes the next author copy the logic.
- Never publish these through the barrel:
  - views
  - routes
  - the manifest
  - `response-schemas.ts`
  - locales
- `schemas.ts` is also kept out unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, and `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets that chunk.
- The governing rule is in `docs/understand/strategic-ddd.md` §5.
