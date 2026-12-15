---
source: src/modules/products/tests/products-store.ts
source_sha256: afebcfe2d97f95b9abdcc0fdfe7c7acebfec07af68ea0008a2a56e7a1475f7d8
context_sha256: f0754ffbea2265998f74752533eb1215bf96557171c2509aaa3dae4ef373b564
generated_at: 2026-12-14T12:29:25.255924+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/products-store.ts

## Purpose
A test-only helper that gives specs access to the products store. The `products` barrel no longer publishes the store, so specs seed data and stub reads through this file instead of importing the store from a sibling module.

## Key elements
- `seedProducts(...products)`: takes any number of `Product` records (type from `@types`) and adds each to the store's dictionary with `addProduct`. This simulates a read that has already returned them.
- `spyOnProductReads()`: returns a `vi.spyOn` spy on the store's `fetchProductsByIds` (the batched read by id). Callers chain `.mockResolvedValue`, `.mockRejectedValue` or `.mockImplementation` to set what the read answers.

## Relationships
- `src/modules/products/store.ts`: both helpers call `useProductsStore()` from `../store`. They use its `addProduct` action and its `fetchProductsByIds` action.
- `src/modules/cart/tests/cart-view.spec.ts`: a neighbor in the dependency graph. It is a cart spec that fits the usage described in the file header, where specs in other modules seed products and stub reads through this helper.

## Notes
- Both helpers call `useProductsStore()` with no arguments. A suitable store or Pinia setup must already be active in the calling spec. This file does not set one up.
- `spyOnProductReads` spies on the store instance returned by `useProductsStore()` and returns the spy.
