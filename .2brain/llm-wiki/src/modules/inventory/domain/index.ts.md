---
source: src/modules/inventory/domain/index.ts
source_sha256: 1e9949f10984f3038feb6472f87dfef00799d385d6e97d65ae11f30109473589
context_sha256: f32558826f58798687750e158db223c727933705ced0104130bde77e61ce2a5d
generated_at: 2026-12-14T11:16:26.443095+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/domain/index.ts

## Purpose
Public entry point (barrel) of the inventory module's domain layer. Its module doc says this layer holds pure rules and is lint-guaranteed to be free of Vue, Pinia, axios and every tier. The file only re-exports from a sibling file, and the doc points to `docs/understand/domain-layer.md`.

## Key elements
- `preorderRows`: re-exported from `./preorder-rows`.
- `PreorderRow` (type): type-only re-export from `./preorder-rows`.

## Relationships
- `src/modules/inventory/domain/preorder-rows.ts` is the only source of the exports. This file adds no logic of its own.
- `src/modules/inventory/index.ts` is a graph neighbor, and it is the module-level entry point. The file content doesn't show how it uses this barrel.
- `src/modules/inventory/components/PreorderProductsTable.vue` is a graph neighbor. It most likely consumes the domain exports, but the file content doesn't show it.
- `src/modules/inventory/tests/preorder-rows.spec.ts` is a graph neighbor and a test for `preorder-rows`.

## Notes
- Anything added to this barrel must stay free of Vue, Pinia, axios and tier imports, because lint enforces that for the domain layer.
- `PreorderRow` uses `export type`, so it is erased at runtime.
