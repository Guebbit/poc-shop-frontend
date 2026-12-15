---
source: src/modules/wishlist/index.ts
source_sha256: c2e5f8d974156dbc102e83672455c1d0703e5433ec08e32c66f5abd41097d528
context_sha256: e867cba6d6c899a0760ae0dd25d7e59c4c18955bfd29608db5e24ea94baf7961
generated_at: 2026-12-14T13:21:16.288444+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/index.ts

## Purpose
Public barrel for the wishlist module. It defines what sibling modules may import from wishlist: the store's exports and the `WishlistToggle` component. Anything not re-exported here is considered module-private.

## Key elements
- `export * from './store'`: re-exports everything the wishlist store exposes.
- `WishlistToggle`: the default export of `src/modules/wishlist/components/WishlistToggle.vue`, re-exported under a named export.

## Relationships
- `src/modules/wishlist/store.ts`: all of its exports are passed through this barrel.
- `src/modules/wishlist/components/WishlistToggle.vue`: its default export is exposed as the named `WishlistToggle`.

## Notes
- Unused exports are allowed on purpose. An unused export costs nothing, while a missing one makes the next author copy the logic.
- These are deliberately never published: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also left out unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The governing rule is in `docs/understand/strategic-ddd.md` §5.
