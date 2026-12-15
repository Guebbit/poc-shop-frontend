---
source: tests/unit/app/layout-default.spec.ts
source_sha256: 7afced126f7bf935aaf39a37559a7b84b8eaa07f2f38f4ad14f504bf2ae00699
context_sha256: 3c35ef05b82f0ecc659d558d2c7fb03137dbb2a355c455fe1dbab9e5481c20b1
generated_at: 2026-12-14T14:38:51.312842+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/layout-default.spec.ts

## Purpose
Unit spec for `LayoutDefault.vue`, the single shell the router mounts as the layout for every route. It checks that the layout reads the hero title, the opt-out flag and the centering flag directly from the matched route's `meta`, and that it renders the footer, the slots modules contribute, and the session-expiry behaviour. The chrome components (`AppNavigation`, `AppHealthBanner`, `AppAnalyticsConsentBanner`, `DialogHost`) are stubbed because their own specs already cover them.

## Key elements
- `leaf(text)`: a trivial component, so `<RouterView />` has something to render.
- `router`: a memory-history router with `/plain` (title only), `/custom` (`customHero` and `centered`), `/no-title`, and one route per entry in `STATIC_PAGES`. The static-page routes exist so the footer's `RouterLink`s can resolve.
- `CHROME_STUBS`: stubs the four chrome components.
- `mountLayout(slots, usedRouter)`: mounts `LayoutDefault` with the real Vuetify, i18n and router. It provides `slots` under `SLOTS_KEY`.
- `beforeEach`: sets up a fresh Pinia and loads the `en` locale.
- Test groups:
  - **the hero**: renders the translated `h1` from `meta.title`. There is no `h1` for `customHero` routes or for routes without a title.
  - **the matched view**: renders the matched route's content. It applies `min-h-[60dvh]` only when the route is `centered`.
  - **a session that died on its own**: bumping `expiredSignal` posts the "session has expired" notification. It also calls `router.replace` with the current path and query and `force: true`. An explicit sign-out (`signOutForTest`) does not trigger a replace.
  - **the footer links**: the footer shows the Legal notice link. With a router that only declares `terms`, it links only "Terms of service".
  - **the privacy choices link**: absent when `VITE_UMAMI_WEBSITE_ID` and `VITE_FARO_URL` are empty. When Umami is configured, clicking it reopens the consent banner (`promptOpen` becomes true) for a visitor who already answered.
  - **what modules contribute**: `app-banners`, `app-dialogs` and `app-footer` slot content is rendered, with the footer content inside `<footer>`. With no contributions, the element count differs from the filled mount by exactly 2.
- Later section (visible part): `built` counters, `TypedLeaf`, `DirtyStaff` (uses the real `useLeaveGuard` with `useSessionStore().isAuth`), `NOTES`, and `pagesRouter()`. These build a router with `/:locale/…` routes (`Leaf`, `Private` with `access: 'auth'`, `Staff` with `access` and `can`, `Home`, `Login` and the static pages). They support tests of leaving or keeping pages, apparently including remount counts and the leave guard.

## Relationships
- `tests/support/unit/fake-session.ts`: provides `signInForTest` and `signOutForTest`, which drive the session store. `signOutForTest` is used in the explicit-logout test.
- `tests/support/stub.ts`: provides `asStub`, imported for stubbing.
- `scripts/audit/unused-locale-keys/scan.ts`: the visible portion has no direct interaction with it. It is likely linked through the locale keys that the spec's translated strings use.

## Notes
- The tests share one module-level `router`. Tests navigate with `router.push(...)` before mounting, and the session-expiry tests spy on `router.replace`.
- `vi.stubEnv` is used in the privacy-link tests to toggle analytics configuration.
- The `/:locale/…` routes in `pagesRouter()` imply locale-prefixed paths in the real app.
