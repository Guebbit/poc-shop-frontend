---
source: tests/unit/app/tour-host.spec.ts
generated_at: 2026-12-14T14:40:59.641230+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/tour-host.spec.ts

## Purpose
Vitest unit spec for `AppTourHost.vue`, the component that decides when to open a guided tour. It covers two triggers: the welcome tour on a signed-in account's first visit, and a `?tour=` query parameter. `useTour` is mocked, so the spec never exercises driver.js. That is covered by a separate `tours.spec.ts`.

## Key elements
- `startTour` / `seen` / `vi.mock('@/app/tours/use-tour.ts')`: the mocked `useTour` returns `startTour` (a resolved-`true` spy) and `hasSeen`, which reads from the `seen` set.
- `makeRouter()`: memory-history router with `Home` (`/`) and `Login` (`/login`) routes, both using a stub page component.
- `mountHost(path)`: pushes the path, mounts `AppTourHost` with the router, flushes promises, and returns `{ router, wrapper }`.
- `signIn(rules)`: sets a viewer on the real `useSessionStore` and calls `setAbilities` with `rules` packed tenant rules (`['read', 'Product', {tenantId}]`) and empty platform rules.
- `beforeEach`: fresh Pinia, clears the `startTour` mock, empties `seen`.
- Test cases:
  - A signed-in account that has not seen the tour gets `startTour('welcome')`.
  - A guest gets nothing.
  - An account with 0 ability rules gets nothing, because the menu the tour points at renders from abilities.
  - A tour already in `seen` is not reopened.
  - `/login` is never covered by a tour.
  - `?tour=checkout&page=2` starts `checkout` and strips only `tour`, leaving `{ page: '2' }`.
  - `?tour=nonsense` starts nothing and leaves an empty query.

## Relationships
This file has no graph neighbors. It is a standalone spec that imports the component, the session store, and the tour runner hook directly, and nothing in the dependency graph links to it.

## Notes
- The router needs a route named `Login`, because the component identifies the sign-in screen by that name ("named as the shell expects").
- `checkout` is treated as a known tour id and `nonsense` as unknown. The spec does not show how the host decides this.
