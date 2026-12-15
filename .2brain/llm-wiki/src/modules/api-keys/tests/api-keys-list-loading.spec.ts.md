---
source: src/modules/api-keys/tests/api-keys-list-loading.spec.ts
source_sha256: f62c6a91e2a85f20e093cdefd3c28a4f45dbc70454fd9fb506d19d21713862ad
context_sha256: 408e67ae04b1ecf73b6558c41e93aa4dae247b2498cc3e451daed18df9729047
generated_at: 2026-12-14T10:44:41.022988+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/api-keys-list-loading.spec.ts

## Purpose
Vitest spec for the `ApiKeysList` view. It checks that, while the credentials list is loading, the table shows the app's loading label (`generic.loading-state`) rather than the half-filled `generic.loading` ("loading {load}") that data tables previously showed by mistake. It also checks that a failed read makes the empty table show a "couldn't load" message instead of "no data".

## Key elements
- `wireModulesIntoCore()`: called at import time to wire the modules into the core before any tests run.
- `vi.mock('@api', ...)`: keeps the real exports but replaces `listApiKeys` with a promise that never resolves, so the table stays in its loading state.
- `router`: a memory-history router. It has a `/:locale` route with `RouterView` as the component, and the children come from `collectModuleRoutes(enabledModules)`. This is the real module route tree, so the list's links resolve.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- `ApiKeysList loading text` test: pushes `/en/api-keys`, mounts `ApiKeysList` with router, vuetify and i18n, and flushes promises. It then expects `.v-data-table-rows-loading` text to equal `i18n.global.t('generic.loading-state')`.
- `ApiKeysList failed load` test: makes `listApiKeys` reject once with `Error('network down')`. It expects the table text to contain `"Couldn't load this list. Try again."` and not to contain `"No data available"`.

## Relationships
- `src/modules/api-keys/views/ApiKeysList.vue`: the component under test, mounted directly.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, which is invoked at the top of the file.

## Notes
- The second test asserts the English message as a literal string, while the first test uses the i18n key.
- The tests use promise chains, with `return`, rather than `async`/`await`.
- The failure test depends on `mockRejectedValueOnce`, which overrides the never-resolving default for a single call.
