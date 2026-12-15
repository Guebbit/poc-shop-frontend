---
source: src/modules/cart/tests/track-stores.ts
source_sha256: 76ccab015bc19f2550eca6d1f85cd6abb9399034ceeb1df5093c1d4705376ca8
context_sha256: 9d5c0f72c124af261de9354f27b167586a1060661fa6fd153025ca998a062245
generated_at: 2026-12-14T11:06:29.201667+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/track-stores.ts

## Purpose
A test helper that tracks every cart store a spec creates so they can all be disposed after each test case. Disposal matters because each cart store adds a `storage` listener to `globalThis`, which would otherwise outlive its case. It is kept separate from `cart-interleave.ts` because that file imports the generated client, which a spec that partially mocks `@api` cannot afford.

## Key elements
- `trackStores()`: factory that keeps a private list of created stores and returns two functions:
  - `fresh()`: calls `useCartStore()`, records the store, and returns it.
  - `disposeAll()`: calls `$dispose()` on every tracked store, then resets the list. Intended to be called from `afterEach`.
- `CartStore` (internal type): `ReturnType<typeof useCartStore>`. It is not exported.

## Relationships
- Imports `useCartStore` from `src/modules/cart/store.ts`, which is the only runtime dependency.
- The neighboring specs in `src/modules/cart/tests/` are its consumers: `guest-cart-store.spec.ts`, `store-add-key.spec.ts`, `store-checkout-key.spec.ts`, `store-double-seed.spec.ts`, `store-interleavings.spec.ts`, `store-late-answer.spec.ts`, `store-stale-answer.spec.ts` and `store-stock-poll.spec.ts`. They are linked to it in the dependency graph.

## Notes
- Each call to `trackStores()` has its own list, so a spec should create one tracker and call `disposeAll` in `afterEach`.
- Stores created by calling `useCartStore()` directly, not through `fresh()`, are not tracked and will not be disposed.
- Keep this file free of imports from the generated API client. The header comment gives that as the reason it is separate from `cart-interleave.ts`.
