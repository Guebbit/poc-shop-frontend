---
source: tests/support/unit/watch-handle.ts
source_sha256: d64316fa50e547c5d2673c8a673b68ef0e91196b3d799a98cb6aa15df0e69cfd
context_sha256: 8df8237ee69fc1216960375c93224dc77e843b9f3e4b90abe7693ffbfa976b81
generated_at: 2026-12-14T14:35:00.838907+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/watch-handle.ts

## Purpose
A shared test helper that provides a stand-in `IWatchHandle` for specs that mock a store's `watchTarget`/`watchOne` (e.g. `useX`, `watchProduct`). With the watcher mocked, the mounted component never sets up a real TanStack watcher. vue-toolkit 5 watchers return the watched `data` and its `isFetching`/`isPending`/`dataUpdatedAt` state alongside `{ stop, refetch, suspense, error }`. This file keeps that shape in one factory instead of four specs each building it by hand.

## Key elements
- `noopWatchHandle<T>()`: returns an `IWatchHandle<T | undefined>` for a handle that never fetched:
  - `data`: a computed that yields `undefined`.
  - `isFetching`: `ref(false)`.
  - `isPending`: `ref(true)`.
  - `dataUpdatedAt`: `ref(0)`.
  - `stop`: a no-op function.
  - `refetch` and `suspense`: both resolve `undefined`.
  - `error`: `ref(null)`.

## Relationships
- Imports `computed` and `ref` from `vue`, and the `IWatchHandle` type from `@guebbit/vue-toolkit`.
- It is used by the four view specs that mock store watchers:
  - `src/modules/orders/tests/order-edit-view.spec.ts`
  - `src/modules/orders/tests/order-view.spec.ts`
  - `src/modules/products/tests/product-view.spec.ts`
  - `src/modules/users/tests/user-view.spec.ts`

## Notes
- The returned handle is always in the "pending, never loaded" state (`isPending` is `true`, `data` is `undefined`). A spec that needs loaded data has to build its own handle or override fields.
- `data` is a read-only computed, so it can't be assigned to.
