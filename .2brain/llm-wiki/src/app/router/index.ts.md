---
source: src/app/router/index.ts
source_sha256: cfb594e1b4fb166cdf7b2599f221c6f3d15b7d8d84a75c93a5aaf20de0ee67fa
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T10:59:55.884268+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/router/index.ts

## Purpose
Builds and configures the app's single Vue Router instance. All routes live under a `/:locale` prefix. Domain routes come from enabled modules through the kernel registry, so this file names no domain. It also installs the navigation guards and error handling (guard and error-handler details are partly beyond what is visible here).

## Key elements
- `moduleRoutes`: the result of `collectModuleRoutes(enabledModules)`. This is the only way domain routes enter the router.
- `shellChildRoutes`: the shell's own routes, `Home` (empty path) and `Error` (`error/:status/:message?`). Both are lazy-loaded. `Error` sets `customHero` and `centered` in its meta.
- `assertUniqueRoutes([...shellChildRoutes, ...moduleRoutes])`: runs at import time, before `createRouter`. A name or path collision fails the build instead of silently dropping a route.
- `appName`: from `brandName()`. It is the tab-title suffix, and it is the whole title on routes that declare none.
- `localeLessRedirects`: one redirect per first path segment that the app actually serves. For example, `/notes/42` becomes `/<defaultLocale>/notes/42`. Declared before `/:locale`, so unknown segments like `/nonsense` are still treated as an unsupported locale.
- `anchorOffset()`: reads the root element's `scroll-padding-top`, which is the app bar height. It is used to offset anchor scrolling.
- `prefersReducedMotion()`: checks `prefers-reduced-motion` on each call.
- `router`: created with `createWebHistory(import.meta.env.BASE_URL)`.
  - `scrollBehavior`:
    - Restores the saved position on history navigation.
    - For an anchor hash, awaits `waitForAnchor` and then scrolls to the element with the offset.
    - Returns `false` when only the query changed (same path).
    - Otherwise scrolls to the top.
    - Uses smooth scrolling unless reduced motion is preferred.
  - Route table:
    - `/` redirects to `Home` in the default locale.
    - `/oauth/callback` redirects through `oauthCallbackLocation(to.query)`.
    - The locale-less redirects.
    - `/:locale`, rendered with `RouterView`, has one empty-path child. That child lazy-loads `LayoutDefault.vue` and holds the shell routes, the module routes and a `:catchAll(.*)` redirect to the `Error` route (404, `error-page.not-found`).
    - A top-level `/:catchAll(.*)` also redirects to the 404 `Error` route in the default locale.
- `registerStaleDeployRecovery(globalThis)`: called once at module load, so it is armed before the first lazy import can fail.
- `router.onError`: reports the error through `useObservabilityStore().captureException`, with the store call wrapped in a try/catch. It then calls `recoverFromStaleDeploy` (the remainder of the handler is not visible here).

## Relationships
No graph neighbors are listed. From its imports, it depends on:
- `@/kernel/registry` and `@/modules`, for route collection and uniqueness checks.
- `@/app/guards/*`, for `tryRestoreAuth`, `enforceRouteAccess` and `localeChoice`.
- `@/i18n`, for `getDefaultLocale` and `translate`.
- `@/app/router/` helpers: `oauth-callback`, `navigation`, `announcer`, `anchor` and `stale-deploy`.

## Notes
- `onError` redirects using the failed navigation's `to`, not `router.currentRoute`. The navigation aborts before it commits, so `currentRoute` is still the page being left.
- Use `import.meta.env.BASE_URL` for history, not `VITE_APP_BASE_URL`, which vue-router would treat as a full origin.
- `LayoutDefault` is imported lazily on purpose, to keep the nav, banners and dialog hosts out of the entry chunk (see `entry-chunk-budget.spec.ts`).
- `scrollBehavior` carries an `eslint-disable` for a vue-router deprecation, with a follow-up to move to the ScrollRestoration API.
- Module coupling is checked by the generated `moduleCouplingRules` in `eslint.config.ts`, at lint time rather than in this file.
