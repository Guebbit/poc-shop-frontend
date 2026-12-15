---
source: src/modules/orders/index.ts
source_sha256: 03ab596f205aa20bec72a8953458a00c5eaf408490912a395b04bf5228679577
context_sha256: f8261d087ab275d7df426b88cf08b2721a065ce67403097fe8716e94cfecebb1
generated_at: 2026-12-14T11:54:23.745625+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/index.ts

## Purpose
Public barrel for the Orders module. It lists everything a sibling module may import from Orders. The header comment says unused exports are allowed on purpose, because a missing export makes the next author copy the logic.

## Key elements
- `export * from './enums'`: order enums.
- `export * from './store'`: the main orders store.
- `export * from './purchase-holds-store'`, `'./own-purchase-hold-store'` and `'./held-accounts-badge-store'`: the purchase-hold and held-accounts-badge stores.
- `export * from './composables/use-held-accounts-badge'`, `'use-order-documents'` and `'use-order-hero'`: composables.
- `export * from './domain'`: the domain layer's public surface.
- Named re-exports of Vue components, each taken from the component's default export:
  - `OrderTimeline`
  - `ShippingAddressForm`
  - `BillingAddressForm`
  - `PurchaseHoldNotice`
  - `UserPurchaseHoldDialog`

## Relationships
- It only re-exports. It defines no logic of its own.
- Every neighbor listed is re-exported here:
  - the three composables
  - the four stores (`store.ts`, `purchase-holds-store.ts`, `own-purchase-hold-store.ts` and `held-accounts-badge-store.ts`)
  - `enums.ts`
  - `src/modules/orders/domain/index.ts`
  - the five `.vue` components
- Sibling modules are meant to import from this barrel.

## Notes
- Deliberately not published:
  - views
  - routes
  - the manifest
  - `response-schemas.ts`
  - locales
  - `schemas.ts`, unless a sibling imports it
- `schemas.ts` stays out because it pulls the generated Zod contract into the entry chunk. `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets that chunk.
- The rule behind the barrel is in `docs/understand/strategic-ddd.md` §5.
- Because most entries use `export *`, anything newly exported from those files becomes public automatically.
