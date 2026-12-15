---
source: tests/unit/app/router/router-prose-pages.spec.ts
source_sha256: 9c984e01c4b2a4e73ade8bb7cad2bc71f09a61be5fe7ac8d20aff62fa6a888de
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:40:25.958313+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/router-prose-pages.spec.ts

## Purpose
A Vitest spec that checks the router resolves the static prose pages (`terms`, `privacy`, `legal`) to the correct route names. It was split out of `router-core.spec.ts`. Terms comes from the `account` module and privacy from the `site` module, so this file declares `// requires-module: account, site`. The router wiring itself needs only notes. The test matters because the route name is computed (`'Static' + page[0].toUpperCase() + page.slice(1)`). A typo in that expression would break navigation by name without TypeScript catching it.

## Key elements
- **`vi.mock('@/app/guards/authentications.ts')`**: stubs `tryRestoreAuth` (resolves) and `enforceRouteAccess` (returns `undefined`). Access enforcement is bypassed, so only the route records are tested.
- **`vi.mock('@/infrastructure/observability/store.ts')`**: stubs `useObservabilityStore` to return a `captureException` mock.
- **`loadRouter()`**: calls `vi.resetModules()` and dynamically imports `@/app/router`. It then pushes `/`, awaits `isReady()`, and returns the router. This gives each test a fresh router, since the router holds navigation state and history is global.
- **`beforeAll`**: imports `@/app/router` once, with a 60s timeout. This warms the module graph (Vuetify included) outside any test's time budget.
- **`beforeEach`**: sets a new Pinia, clears mocks, and resets `history` to `/`.
- **`describe('static prose pages')`**: an `it.each` over `[page, name]` pairs. It pushes `/en/<page>` and asserts `router.currentRoute.value.name` matches the expected name:
  - `terms` → `StaticTerms`
  - `privacy` → `StaticPrivacy`
  - `legal` → `StaticLegal`

## Relationships
No graph neighbors are listed. The file imports the real `@/app/router` and mocks the guards module and the observability store. It also uses `pinia` and `vitest`.

## Notes
- The `requires-module: account, site` header means the file only applies when both modules are present.
- Routes are requested under the `/en/` locale prefix.
- Auth guards are mocked out, so this spec says nothing about access control.
