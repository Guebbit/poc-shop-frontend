---
source: src/kernel/route-link.ts
generated_at: 2026-12-14T10:06:35.206457+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/route-link.ts

## Purpose
Provides helpers that build a route location for a sibling module's route only if the router actually has that route. A module reaching another module's route by name creates a dependency that `dependsOn` can't see, so `hasRoute` is used to avoid `vue-router`'s throw on an unresolved name. It lives in `kernel` because it knows nothing about this app's own routes, only the module system's `hasRoute` contract. Modules may import kernel but not `src/app` (per the module-boundary rules in `eslint.config.ts`).

## Key elements
- `linkIfRouted(router, name, parameters?, query?)` returns `{ name, params?, query? }` when `router.hasRoute(name)` is true, otherwise `undefined`. `params` and `query` are included only when provided. The caller decides what `undefined` means, such as hiding the link or falling back to a known route like `Home`.
- `localizedLinkIfRouted(router, name)` is `linkIfRouted` for a parameterless route. It passes the result through `routerLinkI18n` so the location is under the visitor's locale, and returns a `RouteLocationRaw` (what `RouterLink` takes) or `undefined`.

## Relationships
- This file has no graph neighbors.
- `localizedLinkIfRouted` calls `routerLinkI18n` (imported from `@/i18n/router-link.ts`) to localize the location.
- Only types are imported from `vue-router` (`LocationQueryRaw`, `RouteLocationRaw`, `RouteParamsRawGeneric`).
- The router parameter is structurally typed as `{ hasRoute: (name: string) => boolean }`, so it doesn't depend on a concrete router.

## Notes
- Not needed for routes declared via `dependsOn` (e.g. `cart` → `products`'s `ProductsList`). That coupling is already reviewed and visible, so a missing route there is a deliberate deployment choice.
- `localizedLinkIfRouted` takes no params or query. Use `linkIfRouted` directly for routes that need them.
- When the route doesn't resolve, `name`, `params` and `query` are all omitted, so the result is `undefined`.
