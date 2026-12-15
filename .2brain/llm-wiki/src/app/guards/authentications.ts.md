---
source: src/app/guards/authentications.ts
source_sha256: 48ca23257db6125e1633f6a6cd534d8302707ee9e6df19cfc90728e0b22b77a1
context_sha256: 1f816523da571c70239ef3d4ac2e8610e9de3cbb286f1e38a5817c2f13639003
generated_at: 2026-12-14T09:52:15.097636+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/guards/authentications.ts

## Purpose
Route access control for the router. It defines the `meta.access` / `meta.can` vocabulary for routes and provides the two global guard functions that silently restore the session and then enforce a route's requirement. The decision itself is delegated to `canAccess` (`src/kernel/route-access.ts`), the same predicate the nav and History link use, so reachability and visibility cannot disagree.

## Key elements
- `RouteAccess` — type `'guest' | 'auth' | 'open'`. `guest` is anonymous-only, `auth` is any authenticated visitor, and `open` is anyone. For `open`, `meta.can` is asked only of signed-in visitors. A missing value means the route is public.
- `RoutePermission` — a `[action, subject]` CASL pair, typed per `PermissionSubject` using `ActionOn<TSubject>`. An invalid combination such as `['checkout', 'Order']` is a compile error.
- `declare module 'vue-router'` — augments `RouteMeta` with:
  - `access`
  - `can`
  - `title` (dictionary key used for `document.title`, the route announcer and the `LayoutDefault` hero)
  - `customHero` (the route renders its own `PageHeader` instead of the generic hero)
  - `centered` (`LayoutDefault` centers the content column)
- `tryRestoreAuth()` — calls `sessionCredential()?.restore()` if a credential module is registered. It always resolves to `void`, swallowing both the payload and any error. With no credential module the visitor stays a guest.
- `enforceRouteAccess(to, router)` — returns `undefined` to allow the navigation, or a redirect location. It builds `{ isAuth, can }` from the session store and calls `canAccess(to.meta, visitor)`. On denial it adds a translated notification and redirects:
  - `access === 'guest'` (already signed in): `navigation.error-already-logged`, then redirect to `Home`.
  - Anonymous: `navigation.error-not-logged`, then `signInLocation(router, to.fullPath, locale)`, which keeps the `continue` target.
  - Authenticated but not permitted: `navigation.error-forbidden`, then redirect to `Home` with no `continue` target.

## Relationships
- `src/infrastructure/session.ts` supplies:
  - `useSessionStore` (`isAuth`, `can`)
  - `sessionCredential` (the `restore()` hook)
  - the `ActionOn` and `PermissionSubject` types behind `RoutePermission`
- Other imports:
  - `canAccess` from `@/kernel/route-access`
  - `readLocaleParameter` and `signInLocation` from `@/app/router/navigation`
  - `translate` from `@/i18n`
  - `useNotificationsStore` from `@guebbit/vue-toolkit`

## Notes
- The two guards are meant to run in order in a single global `beforeEach`: `tryRestoreAuth` first, so `enforceRouteAccess` only reads state and never fetches it. A per-route `beforeEnter` is deliberately avoided, so the route record is the only place a requirement is written.
- `session.can` is read directly off the store, not through `storeToRefs`, which drops actions. This keeps it bound to the live abilities.
- `router.hasRoute` is passed in so `signInLocation` can handle builds with no `account` module (no `Login` route). Pushing an unresolvable name would throw.
- The `RouteMeta` augmentation checks only the **value** of `access`. A misspelled **key** (`acces`) type-checks and the route reads as public, because vue-router's `RouteMeta` extends `Record<PropertyKey, unknown>`. Each module's `<module>/tests/routes.spec.ts` (for example `src/modules/shop/tests/routes.spec.ts`) pins every route's `meta.access` to catch this.
- Roles are deliberately not a ladder. Narrower requirements go in `meta.can` and are evaluated against the server's published rules.
