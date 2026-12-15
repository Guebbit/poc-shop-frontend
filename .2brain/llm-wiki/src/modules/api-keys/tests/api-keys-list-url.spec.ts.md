---
source: src/modules/api-keys/tests/api-keys-list-url.spec.ts
source_sha256: f4f4b0a0e55d7f59063700e0820f0b8ac010ae3ab22717af8151f0d0f68fd241
context_sha256: 408e67ae04b1ecf73b6558c41e93aa4dae247b2498cc3e451daed18df9729047
generated_at: 2026-12-14T10:44:55.613354+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/api-keys-list-url.spec.ts

## Purpose
A Vitest spec verifying that the API keys (credentials) list view keeps its page, page size and sort in the URL. A link naming those values opens the list there, and the very first `listApiKeys` request already uses them. Clicking a sortable header writes the sort back to the URL.

## Key elements
- `wireModulesIntoCore()` — called at import time to wire the enabled modules into the core before anything else runs.
- `vi.mock('@api', ...)` — keeps the real `@api` exports but replaces `listApiKeys` with a stub that resolves an empty page (`items: []`, `totalItems: 0`, `maxExpiresAt: undefined`).
- `router` — a real vue-router instance on memory history. It mounts `collectModuleRoutes(enabledModules)` as children of `/:locale` (rendered through `RouterView`), so the list's links resolve.
- `beforeEach` — clears mocks, sets a fresh Pinia, and awaits `loadLocale('en')`.
- Tests in `describe('ApiKeysList URL state')`:
  - Navigating to `/en/api-keys?page=2&pageSize=20` leads to `listApiKeys` being called with `{ page: 2, pageSize: 20 }`.
  - `?sort=-expiresAt` leads to a first request containing `sort: ['-expiresAt']`.
  - With `?page=2`, clicking the "Expires" `th` makes the last call contain `sort: ['expiresAt']` and `page: 1`. The test then waits (`vi.waitFor`) for `router.currentRoute.value.query.sort` to equal `'expiresAt'`.

## Relationships
- `src/modules/api-keys/views/ApiKeysList.vue` — the component under test. It is mounted with the router, Vuetify and i18n plugins.
- `tests/support/unit/wire-modules.ts` — supplies `wireModulesIntoCore`, imported by relative path with a `.ts` extension.
- Other imports: `@api` (mocked `listApiKeys`), `@/kernel/registry` (`collectModuleRoutes`), `@/modules` (`enabledModules`), `@/i18n`, `@/ui/vuetify`.

## Notes
- The tests use promise chains and return the promise instead of `async/await`.
- The header lookup is by cell text (`'Expires'`), so it depends on the English locale loaded in `beforeEach`.
- Page and sort assertions in the first two tests check the call arguments of the mocked `listApiKeys`, not rendered output.
