---
source: src/kernel/route-link.ts
generated_at: 2026-12-19T11:06:43.856158+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/route-link.ts

## Purpose
Provides module-system-generic helpers for building a route location to a sibling module's route by name, but only when that route actually exists in the current build. A module reaching a sibling's route is a dependency that `dependsOn` cannot see, so these helpers use `router.hasRoute` to avoid `vue-router`'s throw on an unresolved name. The file lives in `kernel` because it knows nothing about this app's routes, only the `hasRoute` contract. Modules may import kernel but not `src/app` (per the module-boundary rules in `eslint.config.ts`).

## Key elements
- `linkIfRouted(router, name, parameters?, query?)` returns `{ name, params?, query? }` if `router.hasRoute(name)` is true, and `undefined` otherwise. `params` and `query` are included only when provided. The caller decides what `undefined` means: hide the link, or fall back to a route that is certain to exist (usually `Home`).
- `localizedLinkIfRouted(router, name)` is `linkIfRouted` for a parameterless route. It wraps the result with `routerLinkI18n` so the location is under the visitor's locale, and returns a `RouteLocationRaw` (what a `RouterLink` takes) or `undefined`. Its documented use case is the privacy notice link, which a build without `site` does not have.

## Relationships
- No graph neighbors are listed for this file.
- Outside the graph, it uses `routerLinkI18n` from `@/i18n/router-link.ts` to localize the location in `localizedLinkIfRouted`, and imports only types from `vue-router`.
- The router parameter is structurally typed as `{ hasRoute: (name: string) => boolean }`, so no concrete router import is needed.

## Notes
- Don't use these helpers for routes reached through a `dependsOn`-declared dependency (e.g. `cart` → `products`'s `ProductsList`). That coupling is already reviewed and visible, so a missing route there is a deliberate deployment choice.
- `parameters` and `query` are optional because routes differ in shape. For example, `AuditLog` takes only a query param (`{ target: id }`) and no path param.
