---
source: src/modules/orders/domain/index.ts
source_sha256: 40005e8cdb425f9027c6693c50bcb83d2c6d3dfc2338df90aa8fa9de71f9095c
context_sha256: b43260e67d0d74b0e3753ca01bd722f700fe0f672e018b21894b57e0566c446e
generated_at: 2026-12-14T11:53:16.932998+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/domain/index.ts

## Purpose
Barrel file and public entry point for the Orders domain layer. Its module doc describes the layer as pure rules, lint-guaranteed to be free of Vue, Pinia, axios and every tier. The file contains no logic. It only re-exports functions and types from the sibling domain files, so consumers import from one place.

## Key elements
- `isWholeOrder` (from `./whole-order`): re-exported function.
- `reorderOutcome` (from `./reorder`): re-exported function. The types `ReorderedOrderLine` and `ReorderOutcome` are re-exported with it.
- `describeTimelineEntry` (from `./timeline`): re-exported function. The types `OrderTimelineType`, `TimelineLine` and `TimelineTools` are re-exported with it.
- `exportRefusalOf` (from `./export-refusal`): re-exported function. The type `ExportRefusal` is re-exported with it.

## Relationships
- **Re-exports from** `src/modules/orders/domain/whole-order.ts`, `src/modules/orders/domain/reorder.ts`, `src/modules/orders/domain/timeline.ts` and `src/modules/orders/domain/export-refusal.ts`. These files hold the actual implementations.
- **Consumers in the graph:** `src/modules/orders/index.ts` (the module's top-level entry), the views `src/modules/orders/views/OrderTarget.vue` and `src/modules/orders/views/OrdersList.vue`, and the component `src/modules/orders/components/OrderTimeline.vue`. Whether each one imports through this barrel is not visible from this file.
- **Tests:** `src/modules/orders/tests/reorder-domain.spec.ts` and `src/modules/orders/tests/timeline-domain.spec.ts` cover the reorder and timeline rules.

## Notes
- Types are exported with `export type`, so they are erased at compile time.
- New domain rules must be added here to become part of the layer's public surface.
- The module doc points to `docs/understand/domain-layer.md` for details on the domain layer.
