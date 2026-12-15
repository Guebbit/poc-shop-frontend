---
source: src/modules/delivery/index.ts
source_sha256: bf6c44edf114c6601134d8d8e39d835081985e05a147654b7e3e444d4e0f21f2
context_sha256: bf95979ec842c2f24c35cce1f0f89d31dd98ded64c7f787661a7db9163ffbc78
generated_at: 2026-12-14T11:10:33.578769+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/index.ts

## Purpose
Public barrel for the delivery module. It defines everything a sibling module may import from delivery: enums, the store, a composable, domain exports, and the shared Vue components. Its header comment says unused exports are deliberately allowed, because a missing export would lead the next author to copy the logic.

## Key elements
- `export * from './enums'`: delivery enums.
- `export * from './store'`: the delivery store.
- `export * from './composables/use-preorder-summaries'`: the preorder summaries composable.
- `export * from './domain'`: the domain layer's public exports.
- Re-exported components, each as a named export of the component's default export:
  - `FulfillmentOrderCard`
  - `HoldDialog`
  - `PreorderFulfillmentTable`
  - `ReportLostDialog`
  - `ShipItemsDialog`
  - `ShipmentPanel`
  - `ShipmentRow`
  - `ShippingMethodName`
  - `ShippingSelector`

## Relationships
The file contains only re-exports, and every graph neighbor is re-exported from it.
- `src/modules/delivery/enums.ts`, `src/modules/delivery/store.ts`, `src/modules/delivery/composables/use-preorder-summaries.ts` and `src/modules/delivery/domain/index.ts` are re-exported with `export *`.
- Each of the nine `src/modules/delivery/components/*.vue` files is re-exported as a named export.

## Notes
- The header lists what is never published: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also left out unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The governing rule is documented in `docs/understand/strategic-ddd.md` §5.
- Because the file uses `export *`, anything newly exported from `enums`, `store`, the composable or `domain` becomes public automatically. New components need an explicit line here.
