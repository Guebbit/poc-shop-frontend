---
source: src/modules/delivery/domain/index.ts
source_sha256: c2991463295aefce2d4ffb2794ce306f55464d53bd4fdba1f527de4c002df85b
context_sha256: bcd490ecdaf2f6697f708747c976fc0c7dc42fac350b3d8d6998016d2c6dcf56
generated_at: 2026-12-14T11:10:08.793153+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/domain/index.ts

## Purpose
Public barrel for the delivery module's domain layer. It re-exports the pure shipping rules from `./ship-lines` so other code imports from one entry point. Per its module doc, the layer is lint-guaranteed free of Vue, Pinia, axios and every tier. It points to `docs/understand/domain-layer.md` for background.

## Key elements
- `readShipLines`, `shipmentCount`, `shippableLines`: runtime functions re-exported from `./ship-lines`.
- `ShipLineInput`, `ShipLinesVerdict`: types re-exported from `./ship-lines` via `export type`.

The file defines no logic of its own.

## Relationships
- `src/modules/delivery/domain/ship-lines.ts`: the sole source of every export here.
- `src/modules/delivery/tests/ship-lines.spec.ts`: a graph neighbor, so it is related to this layer's code. Nothing in the file shows whether it imports through this barrel or from `ship-lines` directly.
- `src/modules/delivery/components/ShipItemsDialog.vue` and `src/modules/delivery/components/ShipmentPanel.vue`: UI components that are graph neighbors. The file doesn't show which of these exports they use.
- `src/modules/delivery/index.ts`: the module-level entry point, also a neighbor. The file doesn't show whether it re-exports this barrel.

## Notes
- New domain rules need an export added here to be part of the layer's public surface.
- Types use `export type`, which keeps them erased at runtime.
- The no-Vue/Pinia/axios/tier constraint is enforced by lint, so any domain code reachable from this barrel must stay free of those dependencies.
