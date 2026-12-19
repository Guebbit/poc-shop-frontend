---
source: tests/unit/app/router/router-prose-pages.spec.ts
source_sha256: 9c984e01c4b2a4e73ade8bb7cad2bc71f09a61be5fe7ac8d20aff62fa6a888de
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:16:14.363547+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/router-prose-pages.spec.ts

## Purpose
A Vitest unit spec that checks the router's static "prose page" routes. It was split out of `router-core.spec.ts`. The terms route comes from the `account` module and the privacy route from the `site` module, so the file declares `// requires-module: account, site`. It exists because each route name is computed (`'Static' + page[0].toUpperCase() + page.slice(1)`). A typo in that formula would only show up as a dead link, and TypeScript can't catch it.

## Key elements
- **Mocks**
  - `src/app/guards/authentications.ts` is mocked so `tryRestoreAuth` resolves and `enforceRouteAccess` returns `undefined`. Access enforcement is let through, so only the route records are tested.
  - `src/infrastructure/observability/store.ts` is mocked so `useObservabilityStore` returns a `captureException` stub.
- **`loadRouter()`**
  - Calls `vi.resetModules()` and re-imports `@/app/router` to get a fresh router.
  - Pushes `/` and waits for `isReady()`.
  - The comment gives the reason: the router holds navigation state and history is global.
- **`beforeAll`**
  - Imports `@/app/router` once with a 60s timeout. This pays the module-graph cost (Vuetify included) outside any test's time budget.
- **`beforeEach`**
  - Sets a fresh Pinia, clears mocks, and resets history to `/`.
- **`describe('static prose pages')`**
  - Uses `it.each` over three cases: `terms` → `StaticTerms`, `privacy` → `StaticPrivacy`, `legal` → `StaticLegal`.
  - Each case pushes `/en/<page>` and asserts that `currentRoute.value.name` equals the expected name.

## Relationships
The file has no graph neighbors. It imports `@/app/router` and mocks the guards and observability store modules listed above.

## Notes
- The test paths use an `/en/` locale prefix.
- The `requires-module` header means the test needs both the `account` and `site` modules to be present.
