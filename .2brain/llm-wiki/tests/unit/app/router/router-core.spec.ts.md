---
source: tests/unit/app/router/router-core.spec.ts
source_sha256: a5be1cba4158ccd2e52a43a0cac2aac2e8250e5cb15ac6f92fc53ac78cc52416
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-19T12:16:04.872923+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/router-core.spec.ts

## Purpose
Unit tests for the app router in the "core cut" of the build, which has no About, FAQ or Contact route. It is the twin of `router.spec.ts`. A separate kernel spec already proves that `canAccess` decides correctly. This file proves the enforcement is attached to the router and that each route declares the `meta.access` it should. Enforcement is mocked, so the tests cover the router's own behaviour and the route records.

## Key elements
- **`tryRestoreAuth` / `enforceRouteAccess` mocks**: `vi.fn()` stubs wired in through `vi.mock` on the app's authentication guards module. `enforceRouteAccess` is deliberately untyped so tests can call it with one argument. It returns nothing, which lets the navigation through.
- **Observability mock**: the observability store module is mocked so `useObservabilityStore().captureException` is a stub.
- **`loadRouter()`**: calls `vi.resetModules()`, imports the router fresh, pushes `/` and awaits `isReady()`. This gives each test its own router, because the router holds navigation state and history is global.
- **`beforeAll` warm-up**: imports the router once with a 60s timeout. The first import pulls in every view and Vuetify, and that cost used to push the first test past the 5s default under `--coverage`.
- **`beforeEach`**: sets a fresh Pinia, clears mocks, and resets history to `/`.
- **`describe('document title and announcer')`**: checks `document.title` is `<page title> — <app name>`. The app name comes from `VITE_APP_NAME`, with `Guebbit` as the default. The title follows the route and matches `routeAnnouncement` from the router's announcer module. `Home` and `Error` must declare `meta.title`. An aborted navigation leaves the title and announcer alone.
- **`describe('robots meta')`**: `noindex` is set for routes with `meta.access` and for the error page. Public routes get no tag, the tag is removed when the visitor returns to a public route, and only one tag exists at a time. The `robotsContent()` helper reads it.
- **`describe('locale handling')`**: the bare root redirects to the locale-prefixed `Home`.
- **`describe('unknown routes')`**: covers the 404 catch-alls.
  - `/en/this-does-not-exist` goes to `Error` with status `404` and the locale kept.
  - `/notes?tag=a` and `/notes/published/an-example` keep their paths and resolve to `NotesList` and `NotePublished` under the default locale.
  - `/nonsense` is read as a locale and lands on `Home`.
  - `/en/nope/nope/nope` goes to the locale-scoped 404 with the message `error-page.not-found`.
- **`describe('global auth restore')`**: checks `tryRestoreAuth` runs on the initial navigation and again on later ones. The visible content ends partway through this suite.

## Relationships
- Imports `signInLocation` from the router's navigation module.
- Imports `routeAnnouncement` dynamically from the router's announcer module.
- Tests the router at `@/app/router`.
- The graph neighbor `tests/support/e2e/visual-sweep.ts` is not used in the visible portion of this file.

## Notes
- The first line is `// requires-module: notes`. The tests use `NotePublished` and `NotesList`, which are module routes. The notes dictionary is not registered here, so the `NotePublished` title key comes back untranslated (`note-published-page.page-title`).
- `vi.resetModules()` clears the module registry but not Vite's transform cache. That is why the warm-up import makes later imports cheap.
- The `/nonsense` and `/en/nope/nope/nope` tests are deliberately kept as a record. The top-level `/:catchAll(.*)` route is unreachable while `/:locale` stays a single-segment param. These tests would fail if that changed.
- Each module's own route declarations are pinned in its own routes spec, not here.
