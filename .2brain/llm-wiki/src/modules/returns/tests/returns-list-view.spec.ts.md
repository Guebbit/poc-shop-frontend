---
source: src/modules/returns/tests/returns-list-view.spec.ts
source_sha256: f55c010f9f08a36a6ae66af7cf7023179af9d85ae3f6eaddb2c65ed8b76c3eb3
context_sha256: 7edb2b79075595402bffa63fe5aac3aa6914d4d733c9686de35db2e700cf45e7
generated_at: 2026-12-14T12:39:04.849367+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/returns-list-view.spec.ts

## Purpose
Vitest component spec for the returns list page (`ReturnsList.vue`), focused on the "proof of sending" filter. It checks that the URL parameters set by the to-do links (`returnsAwaitingGoods`, `returnsProofGoodsLate`) fill the select and the request. It also checks that a `false` filter counts as a narrowed list, and it covers the empty, load-failed and retry states.

## Key elements
- `router`: a real vue-router with a memory history. Its routes are `/:locale` with children from `collectModuleRoutes(enabledModules)`, so the page reads and writes the URL as it does in the app.
- `vi.mock('@api', ...)`: keeps the real exports and replaces only `listReturns` with a `vi.fn()`.
- `answerSearchWith(items)`: makes `listReturns` resolve with a `ListReturnsResponse` built by `contractResponse(schemas.ListReturnsResponse, ...)`. It uses single-page `meta` and is cast with `asStub`.
- `openAt(url)`: pushes the URL, mounts `ReturnsList` with the router, vuetify and i18n plugins, flushes promises and returns the wrapper.
- `beforeEach`: sets a fresh Pinia, clears mocks, defaults the search to an empty list and loads the `en` locale.
- Test cases:
  - Each to-do link fills `useReturnsStore().filters` and the `listReturns` call (`proofOfSending=false` and `=true`).
  - The select (`[data-test=filter-proof]`) shows "Without proof of sending" or "With proof of sending".
  - With no URL param, `proofOfSending` is undefined in both the store and the request.
  - Submitting the form sends the picked filter and updates `router.currentRoute.query`.
  - `proofOfSending=false` with no results shows "No returns match this search". An unfiltered empty list shows "No returns yet".
  - Returned items render as `[data-test=return-item]`.
  - A failed first search shows `[data-test=returns-load-failed]` and not "No returns yet".
  - Retry (`returns-load-retry`) searches again and lists the result.
  - A failed later search keeps the old rows and shows no failure panel. Reset (`search-reset`) is used to force the search.

## Relationships
- `src/modules/returns/store.ts`: `useReturnsStore()` is read and written directly (`filters`). The store's mapping to `listReturns` is what is under test.
- `src/modules/returns/tests/return-fixtures.ts`: `aReturnListItem` builds the list items.
- `src/modules/returns/views/ReturnsList.vue`: the component under test.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the router is built from the module routes.
- `tests/support/unit/orval-fixture-schema.ts`: `contractResponse` builds a response checked against the generated `@api/schemas` schema.
- `tests/support/stub.ts`: `asStub` casts the response to the `listReturns` return type.

## Notes
- Only `listReturns` is mocked. The store, router, i18n and vuetify are real.
- The comment on the Reset test says Reset searches again whatever the filters, where a plain submit skips an unchanged query.
- The form-submit test waits with `vi.waitFor` because `router.replace` settles a few ticks after the submit.
- The `router` is shared across tests. Each `openAt` pushes a new URL, and the one test that opens two pages unmounts the first wrapper.
