---
source: src/infrastructure/query-client.ts
source_sha256: 7132a5b03605e038609e1bac886299ecb9d3f93427b45d91b2a8290903e71609
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:01:09.586314+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/query-client.ts

## Purpose
Defines the single shared TanStack `QueryClient` used by every `useStructureRestApi` / `useStructureSearchApi` / `useStructureCrudApi` store in the app. Because vue-toolkit 5 keeps no private client, one shared instance is what allows cross-resource cache invalidation (scoped by `resourceKey`).

## Key elements
- `queryClient` — the exported `QueryClient` instance. Its defaults are:
  - queries: `retry: false`, `networkMode: 'always'`
  - mutations: `networkMode: 'always'`

## Relationships
No graph neighbors are listed, and the file imports only `QueryClient` from `@tanstack/vue-query`. Per the file's own documentation, every store passes `queryClient` explicitly through its `queryClient` option.

## Notes
- The client is passed explicitly rather than injected via `VueQueryPlugin`. A Pinia store built outside a mounted component (a unit test, or a router guard run before the app tree exists) has no Vue injection context for `useQueryClient()` to find. Pinia's `app.runWithContext` fallback only works after `app.use(pinia)` on a real, mounted app. The explicit option behaves the same in the app and in store test files.
- The documentation also says `VueQueryPlugin` is installed with this same instance, so a direct `useQueryClient()` call (a one-off component read, devtools) finds the same client.
- The defaults override TanStack's, which would retry an active query 3 times and pause while the browser reports itself offline. Stores and their unit tests expect one request per call with no retry loop to wait out.
