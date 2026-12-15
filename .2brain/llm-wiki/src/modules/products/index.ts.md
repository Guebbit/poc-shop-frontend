---
source: src/modules/products/index.ts
source_sha256: d1196e28fdc4142be8d38fa7ee2c32d03def6487624bff64f0de7d1cb18adca1
context_sha256: 6a09aa52823892c6d0f15ff559f40e8cfe8e65c4cbebd0eba4ef3ddd908c0db3
generated_at: 2026-12-14T12:20:37.802901+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/index.ts

## Purpose
Public barrel for the Products module. It re-exports everything a sibling module is allowed to import, so consumers have a single entry point instead of reaching into internal files.

## Key elements
- `export *` from `./availability`, `./enums`, `./release-date`, `./store`, `./translation-tab-errors` and `./translations-body`: the module's plain TypeScript API.
- `export *` from the composables `use-product-lines`, `use-release-date-confirm` and `use-translated-entity-form`.
- `export * from './domain'`: the domain layer's public surface.
- `ProductCard`: the default export of `src/modules/products/components/ProductCard.vue`, re-exported under a name.

## Relationships
- Contains no logic of its own. It re-exports from each of these neighbors: `src/modules/products/availability.ts`, `src/modules/products/enums.ts`, `src/modules/products/release-date.ts`, `src/modules/products/store.ts`, `src/modules/products/translation-tab-errors.ts`, `src/modules/products/translations-body.ts`, `src/modules/products/domain/index.ts`, the three files under `src/modules/products/composables/` and `src/modules/products/components/ProductCard.vue`.
- Sibling modules are the intended importers. Their imports go through this barrel.

## Notes
- Unused exports are allowed on purpose. An export nobody imports yet costs nothing, while a missing one makes the next author copy the logic.
- The following are never published: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is not published either, unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The governing rule is documented in `docs/understand/strategic-ddd.md` §5.
- Because the barrel uses `export *`, anything newly exported from a re-exported file becomes public automatically.
