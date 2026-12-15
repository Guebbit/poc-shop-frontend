---
source: tests/unit/app/router/router.spec.ts
source_sha256: a67c108cbed6dcbcaa87407b07f84741459ff613b3ba7d7ed9f836ad99dbfc80
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:40:42.836360+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/router.spec.ts

## Purpose
Unit tests proving the app router's enforcement is actually wired up. A separate spec, `tests/unit/kernel/route-access.spec.ts`, covers `canAccess` decisions. This spec covers the router's own behaviour (locale redirect, 404 catch-alls, global auth restore, error-to-redirect mapping) and checks that route records declare the requirements they should. A route that silently loses `meta.access` would look public. Access enforcement is mocked here.

## Key elements
- `tryRestoreAuth` / `enforceRouteAccess`: `vi.fn()` stubs. They replace the auth guard module (`src/app/guards/authentications.ts`). `enforceRouteAccess` is deliberately untyped, so tests can call it with one argument.
- Mock of the observability store (`src/infrastructure/observability/store.ts`): `useObservabilityStore` returns a `captureException` stub.
- `loadRouter()`: calls `vi.resetModules()`, dynamically imports the router module, pushes `/`, waits for `isReady()`, and returns a fresh router per test.
- `beforeAll`: imports the router once with a 60s timeout. This pays the Vuetify/view-graph transpile cost outside any test's budget. The cost had pushed the first test past 5s under `--coverage` only.
- `beforeEach`: sets up a fresh Pinia, clears mocks, and resets `history` to `/`.
- `robotsContent()`: reads `meta[name="robots"]` content from `document.head`, or `null`.
- `describe` blocks (the file is truncated in the source I was given, so later blocks may exist):
  - **document title and announcer**:
    - Title is `"<page title> — <app name>"`. The app name defaults to "Guebbit" and comes from `VITE_APP_NAME`.
    - The title follows the route.
    - `routeAnnouncement` (from `src/app/router/announcer.ts`) gets the untranslated title key.
    - `Home` and `Error` declare a title.
    - An aborted navigation leaves title and announcer untouched.
  - **robots meta**:
    - `noindex` appears on routes with `meta.access` and on the error page.
    - Public routes have no tag.
    - The tag is removed when going back to a public route.
    - Only one tag exists across private pages.
  - **locale handling**: the bare root redirects to the locale-prefixed `Home`.
  - **unknown routes**:
    - `/en/this-does-not-exist` goes to `Error` with status `404`, keeping the locale.
    - Locale-less paths such as `/contact?tag=a` and `/notes/published/an-example` keep their path and query under the default locale.
    - A single unknown segment such as `/nonsense` is treated as a locale and lands on `Home`.
    - A deep path such as `/en/nope/nope/nope` is caught by the locale-scoped catch-all (`error-page.not-found`).
  - **prose pages** (the start of this block is visible): checks the computed `'Static' + Capitalised page` route names.

## Relationships
This file has no graph neighbors. It is a standalone spec that exercises the router through the module imports and mocks listed above.

## Notes
- The header `// requires-module: account, notes, site, tasks` means the spec needs those modules present.
- Navigations such as `/en/notes/published/an-example` hit a module route whose dictionary isn't registered. Its title therefore comes back as the raw key (`note-published-page.page-title`).
- The top-level `/:catchAll(.*)` route is effectively unreachable while `/:locale` stays a single-segment param. The deep-unknown-path test records this and would fail if it changed.
- `vi.resetModules()` doesn't clear Vite's transform cache, so only the first import is expensive.
- Each module pins its own route declarations in its own `routes.spec.ts` under `src/modules/<name>/tests/`, not here.
