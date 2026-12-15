---
source: src/modules/cart/index.ts
source_sha256: 79cbac6445dbb94c195eeb3e77f30ff0753cf95b4d047853da972aab54e9c120
context_sha256: 38e443fd7edc4cd707a9184c6fc10095da4111403f6578d2a187d1fb3ff6affe
generated_at: 2026-12-14T10:52:09.695817+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/index.ts

## Purpose
Public barrel for the cart module. It re-exports everything a sibling module is allowed to import: storage helpers, store, composables, domain code and Vue components. Exports that nobody imports yet are allowed on purpose, so the next author reuses them instead of copying the logic.

## Key elements
- **Storage and calls:** `export *` from `./checkout-attempt-storage`, `./guest-cart-storage` and `./idempotent-calls`.
- **State:** `export *` from `./store`.
- **Composables:** `export *` from `use-cart-focus-refresh`, `use-cart-stock-poll`, `use-checkout-draft`, `use-checkout-refusals`, `use-guest-cart`, `use-line-quantity` and `use-line-warning-text`.
- **Domain:** `export *` from `./domain`.
- **Components:** the default exports of these Vue components, re-exported as named exports: `AddToCartButton`, `CartEmptyState`, `CartLineCard`, `CartStorageRows`, `GuestCart`, `MergeReportAlert` and `SignedInCart`.

## Relationships
- Contains no logic of its own. It only re-exports from the listed neighbors:
  - `checkout-attempt-storage.ts`
  - the seven composables in `composables/`
  - the seven components in `components/`
- Other modules should import cart functionality through this file instead of reaching into internal paths.
- It also re-exports `guest-cart-storage`, `idempotent-calls`, `store` and `domain`, which are not in the neighbor list.

## Notes
- Deliberately not exported: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is not exported unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, and `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets that chunk.
- The module boundary rule is documented in `docs/understand/strategic-ddd.md` §5.
- Because every export uses `export *`, name collisions between the re-exported modules would be a concern when adding new exports.
