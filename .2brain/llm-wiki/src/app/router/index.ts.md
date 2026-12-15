---
source: src/app/router/index.ts
source_sha256: cfb594e1b4fb166cdf7b2599f221c6f3d15b7d8d84a75c93a5aaf20de0ee67fa
context_sha256: 7e35808f67192fd0fc164dc3079f027a42f61f12444e6962a2683dcf9af7eb1a
generated_at: 2026-12-14T09:53:11.380243+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/router/index.ts

## Purpose
Builds and configures the app's Vue Router instance. All routes live under a `/:locale` prefix, and every domain route is contributed by enabled modules through the kernel registry, so this file names no domain. It also owns the shell's own routes (Home, Error), locale-less redirects, scroll behavior, and global navigation error handling. Per the module doc, guards restore the session, enforce `meta.access` and sync the i18n locale, and `afterEach` sets the tab title, the a11y announcement and focus.

## Key elements
- `moduleRoutes`: result of `collectModuleRoutes(enabledModules)`. It refuses two modules that share a name or path.
- `shellChildRoutes`: the shell's own children under `/:locale`, `Home` (path `''`) and `Error` (`error/:status/:message?`, with `customHero` and `centered` meta and `props: true`). Both views are lazy-loaded.
- `assertUniqueRoutes([...shellChildRoutes, ...moduleRoutes])`: runs at import time, before `createRouter`. A collision between a module and the shell (or between modules) fails the build.
- `appName`: from `brandName()`. It follows every page title in the browser tab and stands alone on routes without a title.
- `prefersReducedMotion()`: reads the `matchMedia` setting on each call.
- `localeLessRedirects`: one redirect per distinct first path segment of known routes (for example `/notes/42`). It sends each to the same address under `getDefaultLocale()`.
- `anchorOffset()`: reads `scroll-padding-top` from the document element, so hash targets land below the app bar.
- `router` (created with `createRouter` and `createWebHistory(import.meta.env.BASE_URL)`):
  - `scrollBehavior`:
    - restores the saved position;
    - waits for hash anchors via `waitForAnchor`;
    - leaves the viewport alone when only the query changes;
    - otherwise scrolls to the top;
    - uses smooth scrolling unless reduced motion is requested.
  - Routes, in order:
    - `/` redirects to `Home` in the default locale.
    - `/oauth/callback` redirects through `oauthCallbackLocation(to.query)`.
    - `localeLessRedirects`.
    - `/:locale` renders `RouterView`, with an empty-path child that lazily loads `LayoutDefault.vue`. That layout holds the shell and module routes plus a `:catchAll(.*)` redirect to the `Error` 404 route.
    - A top-level `/:catchAll(.*)` that redirects to the 404 `Error` route in the default locale.
- `registerStaleDeployRecovery(globalThis)`: called once at module load so it is armed before the first lazy import can fail.
- `router.onError`: reports the error to the observability store (`captureException`, wrapped in a try/catch so a failed report never aborts navigation). It then tries `recoverFromStaleDeploy` to reload once to the same target. The rest of the handler is beyond the visible content.

## Relationships
- `src/kernel/registry.ts`: provides `collectModuleRoutes` and `assertUniqueRoutes`, which merge and validate module routes against the shell's own.
- `src/app/router/navigation.ts`: provides `readLocaleParameter` (used by the in-layout 404 catch-all to keep the visitor's locale) and `signInLocation`. Only `readLocaleParameter` is visibly used in the shown content.
- Other imports include the `oauth-callback`, `announcer`, `anchor` and `stale-deploy` router helpers, the `@/app/guards/*` modules, `@/i18n` and `@/modules`.

## Notes
- Use `import.meta.env.BASE_URL` for history, not `VITE_APP_BASE_URL`, which vue-router would treat as a full origin.
- The OAuth callback and `/` redirects sit outside `/:locale` on purpose, because the backend's frontend URL carries no locale.
- `localeLessRedirects` must come before `/:locale`. It covers only segments the app serves, so `/nonsense` is still read as an unsupported locale.
- `LayoutDefault.vue` is lazy to keep the entry chunk within budget (`entry-chunk-budget.spec.ts`).
- `onError` uses the `to` argument, not `router.currentRoute`, because an aborted navigation never commits and `currentRoute` would still be the page being left.
- `scrollBehavior` carries an eslint-disable for a vue-router deprecation, with a follow-up to move to its experimental ScrollRestoration API.
