---
source: src/modules/products/domain/index.ts
source_sha256: 0e5b9edcae0a7699adf0c0308e4c76dc662c6b7d5a26bac33eb83038b9d39200
context_sha256: a43172be69388a526a4f8a54c7a5e2947e443ab19144f559bbae7d8c5b2ecebf
generated_at: 2026-12-14T12:20:03.350840+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/domain/index.ts

## Purpose
Barrel file for the products module's domain layer. It re-exports the layer's public rules and types from one entry point. The module doc comment says this layer holds pure rules and is lint-guaranteed to be free of Vue, Pinia, axios and every tier. It points to `docs/understand/domain-layer.md` for more detail.

## Key elements
- `LOW_STOCK_THRESHOLD`: constant re-exported from `./shelf-state`.
- `shelfStateOf`: function re-exported from `./shelf-state`.
- `ShelfState`: type re-exported from `./shelf-state`.
- `lineStatusOf`: function re-exported from `./line-status`.
- `LineFacts`, `LineStatus`: types re-exported from `./line-status`.

## Relationships
- `src/modules/products/domain/shelf-state.ts` and `src/modules/products/domain/line-status.ts` are the only sources of the re-exports. The tests `src/modules/products/tests/shelf-state.spec.ts` and `src/modules/products/tests/line-status.spec.ts` cover those two files.
- `src/modules/products/index.ts` is a graph neighbor and sits above this barrel in the module.
- `src/modules/products/components/ProductCard.vue`, `src/modules/products/composables/use-product-lines.ts` and `src/modules/products/views/ProductTarget.vue` are also graph neighbors, so they are the likely consumers of these rules. The file content doesn't show which symbols each one uses.

## Notes
- The file contains no logic, only re-exports. Types use `export type`.
- Anything new in the domain layer has to be exported here to be part of the layer's public surface.
- The domain layer must stay free of Vue, Pinia, axios and tier imports. Lint enforces this.
