---
source: src/modules/delivery/composables/use-preorder-summaries.ts
source_sha256: 8f8292146402193886f8682b276b186527eb2553b8b390fcf9440753b32d3f1f
context_sha256: a754159a856a6f3e60cab2e6a249f715d9274dd7e49ada74d8bc536d75a6d517
generated_at: 2026-12-14T11:10:00.324840+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/composables/use-preorder-summaries.ts

## Purpose
A composable that exposes the preorder units of every product by state. It feeds the product table of the preorder board, whose data lives in the `delivery` module. It is a composable rather than direct store access so that a consumer gets only the read it needs, not a wider way into the module's write actions.

## Key elements
- `usePreorderSummaries()`: the only export. It returns an object with three members:
  - `summaries`: a `computed` wrapping the store's `preorderSummaries` ref.
  - `loading`: the store's `loading` ref, passed through via `storeToRefs`.
  - `load`: the store's `fetchPreorderSummaries` action, which re-reads all the summaries.

## Relationships
- `src/modules/delivery/store.ts`: imports `useDeliveryStore` and takes `preorderSummaries`, `loading` and `fetchPreorderSummaries` from it. All state and fetching live there, and this file only reads them.
- `src/modules/delivery/index.ts`: a graph neighbor of this file. The file content does not show how they interact.

## Notes
- `load` is the store action itself, not a wrapper. Calling it triggers the store's fetch, and nothing here fetches automatically.
- `summaries` is a read-only `computed`, but `loading` is the raw store ref.
