---
source: tests/unit/app/router/router-core.spec.ts
source_sha256: a5be1cba4158ccd2e52a43a0cac2aac2e8250e5cb15ac6f92fc53ac78cc52416
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T14:40:20.298665+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/router-core.spec.ts

## Purpose
Vitest suite for the router wiring in the "core cut" of the app, the variant with no About, FAQ or Contact route. It is the twin of `router.spec.ts`. Route-access decisions (`canAccess`) are tested elsewhere. This file checks that enforcement is attached to the router and that routes declare the requirements they should. Enforcement itself is mocked.

## Key elements
- **Mocks**
  - `src/app/guards/authentications.ts` is mocked with `tryRestoreAuth` and `enforceRouteAccess`, both `vi.fn()` stubs. `enforceRouteAccess` is deliberately left untyped so tests can call it with one argument.
  - `src/infrastructure/observability/store.ts` is mocked with a stub `useObservabilityStore` that exposes `captureException`.
- **`loadRouter()`** resets the module registry, re-imports `@/app/router`, pushes `/` and waits for `isReady()`. Each test therefore gets a fresh router.
- **`beforeAll`** imports `@/app/router` once with a 60s timeout. This pays the one-off Vuetify and view transpile cost outside any test's budget, because the first import was timing out under `--coverage`.
- **`beforeEach`** sets a fresh Pinia, clears mocks and resets `history` to `/`.
- **`describe` blocks**
  - *document title and announcer*:
    - `document.title` is `"<page title> — <app name>"`. The app name comes from `VITE_APP_NAME` and defaults to "Guebbit".
    - `routeAnnouncement` (from `src/app/router/announcer.ts`) gets the same title.
    - `Home` and `Error` declare `meta.title`.
    - An aborted navigation leaves both title and announcer unchanged.
  - *robots meta*:
    - A `noindex` tag is set for routes with `meta.access` and for the error page.
    - It is absent for public routes and removed when the visitor returns to one.
    - Only one tag exists across several private pages.
  - *locale handling*: the bare root redirects to the locale-prefixed `Home`.
  - *unknown routes*:
    - `/en/this-does-not-exist` goes to the `Error` route with status 404 and keeps the locale.
    - Locale-less paths such as `/notes?tag=a` resolve to the real page and keep their query.
    - A single unknown segment (`/nonsense`) is read as a locale and lands on `Home`.
    - A deep unknown path (`/en/nope/nope/nope`) is caught by the locale-scoped 404 with message `error-page.not-found`.
  - *global auth restore*: asserts `tryRestoreAuth` runs on the initial navigation and on later ones. The rest of the suite is not visible here.

## Relationships
- The graph lists `tests/support/e2e/visual-sweep.ts` as a neighbor. No interaction with it is visible in the shown portion of this file.
- Within the shown portion, the file depends only on the router modules and the mocked modules listed above.

## Notes
- The first line, `// requires-module: notes`, marks the suite as depending on the `notes` module. Its routes (`NotesList`, `NotePublished`) are used throughout.
- Module dictionaries are not registered here, so `NotePublished`'s title comes back as the raw key `note-published-page.page-title`. `Home` is translated because its key is in the shared dictionary.
- The `/nonsense` and deep-path tests record a design decision. The top-level `/:catchAll(.*)` route is unreachable while `/:locale` stays a single-segment param. The deep-path test would fail if that changed.
- `vi.resetModules()` does not clear Vite's transform cache, so only the first import is expensive.
