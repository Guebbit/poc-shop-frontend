---
source: src/app/guards/authentications.ts
source_sha256: 48ca23257db6125e1633f6a6cd534d8302707ee9e6df19cfc90728e0b22b77a1
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T10:59:05.982046+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/guards/authentications.ts

## Purpose
Route access control for the router. It defines the route-meta vocabulary (`access`, `can`, `title`, and others) and two global-guard functions. One restores the session silently. The other enforces a route's declared access and permission requirements. The actual decision comes from `canAccess` in `src/kernel/route-access.ts`, which the router guard, the nav and the History link all share, so reachability and visibility stay consistent.

## Key elements
- **`RouteAccess`** is the type `'guest' | 'auth' | 'open'`. An absent value means the route is public.
  - `guest`: anonymous visitors only.
  - `auth`: any authenticated visitor.
  - `open`: anyone. `meta.can` is then checked only for signed-in visitors.
- **`RoutePermission`** is a `[action, subject]` pair, the pair CASL is asked. It is derived from `PermissionSubject` and `ActionOn<Subject>`, so an invalid pair such as `['checkout', 'Order']` is a compile error.
- **`declare module 'vue-router'` augmentation of `RouteMeta`**, which adds these fields:
  - `access`: the route's `RouteAccess`.
  - `can`: the `RoutePermission` the screen needs.
  - `title`: dictionary key for the page title. It feeds `document.title`, the route announcer and `LayoutDefault`'s hero.
  - `customHero`: set when the route renders its own `PageHeader` instead of the generic hero.
  - `centered`: makes `LayoutDefault` center its content column.
- **`tryRestoreAuth()`** calls `sessionCredential()?.restore()`. If no credential module is registered, it resolves immediately. It swallows both the payload and any error, so it always resolves to `void` and never blocks navigation.
- **`enforceRouteAccess(to, router)`** reads `isAuth` and `can` from `useSessionStore()` and calls `canAccess(to.meta, visitor)`. If access is allowed, it returns `undefined`. Otherwise it adds a notification message and returns a redirect location:
  - **Authenticated visitor on a `guest` route:** message `navigation.error-already-logged`, redirect to `Home`.
  - **Anonymous visitor:** message `navigation.error-not-logged`, redirect through `signInLocation(router, to.fullPath, locale)`, which keeps a `continue` target.
  - **Authenticated but not permitted:** message `navigation.error-forbidden`, redirect to `Home` with no `continue` target.

## Relationships
- `@/infrastructure/session` supplies `useSessionStore`, `sessionCredential` and the `PermissionSubject` and `ActionOn` types.
- `@/kernel/route-access` supplies `canAccess`, the shared predicate.
- `@/app/router/navigation` supplies `readLocaleParameter` and `signInLocation`.
- `@/i18n` supplies `translate`, and `@guebbit/vue-toolkit` supplies `useNotificationsStore`, for the redirect messages.
- It is meant to be mounted as one global `beforeEach`, with `tryRestoreAuth` running before `enforceRouteAccess`.

## Notes
- `enforceRouteAccess` is registered once globally rather than as a per-route `beforeEnter`. This keeps the route record as the only place a requirement is written.
- `session.can` is read directly off the store because `storeToRefs` drops actions. Reading it this way keeps it bound to the live abilities.
- The `router` parameter only needs `hasRoute`. `signInLocation` uses it because a build without the `account` module has no `Login` route, and pushing an unresolvable name throws. In that case the redirect falls back to Home.
- A misspelled `meta` key such as `acces` is not a compile error, because `RouteMeta` extends `Record<PropertyKey, unknown>`, and the route would read as public. Only the values are type-checked. Each module's `<module>/tests/routes.spec.ts` is what catches misspelled keys.
- There is deliberately no role ladder. Permissions are rules evaluated against the server's published abilities.
