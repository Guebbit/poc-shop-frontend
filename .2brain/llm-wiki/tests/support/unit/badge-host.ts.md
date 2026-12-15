---
source: tests/support/unit/badge-host.ts
source_sha256: 5bb08c2779d0bddb95f6c98a66df9200ae8554500daaf19ef077b19dadac523f
context_sha256: 1fbab802431212425ed2e03d4ae1c97e22d5066e9c74d88df14d4fb835a46bac
generated_at: 2026-12-14T14:31:49.895432+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/badge-host.ts

## Purpose
Test helper for badge specs. It mounts a badge's setup function the way the shell runs it: inside a component, under a router, so route-change triggers have a route to watch. It also provides a helper to simulate tab visibility changes.

## Key elements
- `mountBadge(setup)`: Async. Builds a router with a memory history and three blank routes (`/`, `/a`, `/b`). It pushes `/` and awaits `router.isReady()`. It then mounts a render-nothing component with the router installed as a plugin, and calls `setup()` inside that component's `setup`. It returns `{ router, wrapper, result }`, where `result` is whatever `setup` returned (typed as `T`).
- `setVisibility(state)`: Overrides `document.visibilityState` with `'visible'` or `'hidden'` (via `Object.defineProperty`, configurable) and dispatches a `visibilitychange` event on `document`.
- `Blank` and `renderNothing` (module-private): Placeholder page and render function. The routes exist only to be navigated between.

## Relationships
The four neighboring specs are the consumers in the dependency graph:
- `src/modules/orders/tests/held-accounts-badge.spec.ts`
- `src/modules/shop-tasks/tests/work-feed.spec.ts`
- `src/modules/webhooks/tests/auto-disabled-badge.spec.ts`
- `tests/unit/kernel/use-badge-refresh.spec.ts`

They use this file to run badge accessors or composables under a real router, navigate with the returned `router`, and toggle tab visibility with `setVisibility`.

## Notes
- The routes are fixed at `/`, `/a` and `/b`. Tests that navigate should use these paths.
- `setVisibility` redefines `document.visibilityState` and does not restore it. The value persists until the next call, so tests may need to reset it to `'visible'`.
- `wrapper` is returned so callers can unmount it.
