---
source: src/kernel/route-link.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:06:35.206457+00:00
=======
source_sha256: a8a4ba6d5fdc7fef13004e1eb742758bb4540563e416ac5d3cef795dd44fc15b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T06:10:52.803653+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/kernel/route-link.ts

## Purpose
<<<<<<< HEAD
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
=======
Provides module-system-generic helpers for building a route location to a *sibling* module's route by name, but only when that route exists in the current build. A module reaching a sibling's route is a dependency `dependsOn` cannot see, so `router.hasRoute` guards against `vue-router`'s throw on an unresolved name. The file lives in `kernel` rather than `src/app` because it knows nothing about this app's own routes, and modules may import kernel but not `src/app` (module-boundary rules in `eslint.config.ts`).

## Key elements
- **`linkIfRouted(router, name, parameters?, query?)`**: Returns `{ name, params?, query? }` if `router.hasRoute(name)` is true, otherwise `undefined`. `params` and `query` are included only when provided. The caller decides what `undefined` means, for example hiding the link or falling back to a route that certainly exists (usually `Home`).
- **`localizedLinkIfRouted(router, name)`**: Calls `linkIfRouted` with no parameters, then passes the result through `routerLinkI18n` so it is under the visitor's locale. It returns a `RouteLocationRaw`, which is what `RouterLink` takes, or `undefined` when the route is missing. Its documented use is a sibling's page link, such as the privacy notice, which a build without `site` does not have.

## Relationships
- The dependency graph lists no neighbors for this file.
- Beyond the graph, it imports `routerLinkI18n` to localize the location in `localizedLinkIfRouted`, and it imports only types from `vue-router` (`LocationQueryRaw`, `RouteLocationRaw`, `RouteParamsRawGeneric`).
- Both helpers take a minimal structural router type (`{ hasRoute: (name: string) => boolean }`), so they do not depend on a concrete router instance.

## Notes
- Use this only for reaches that `dependsOn` does not declare. For a declared dependency (for example `cart` → `products`'s `ProductsList`), the coupling is already reviewed and visible, so a missing route is a deployment choice made with the risk understood, and the guard is not needed.
- When the route does not resolve, `name`, `params` and `query` are all dropped, because there is nothing to link to.
- `localizedLinkIfRouted` supports no params or query. Use `linkIfRouted` for parameterized or query-based locations (for example `AuditLog` with `{ target: id }`).
>>>>>>> core
