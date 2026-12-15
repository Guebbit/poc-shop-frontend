---
source: tests/unit/app/forget-viewer-queries-shop.spec.ts
source_sha256: 6f6d3c43b304e291a866e56067e066031bd9f15fa9b527fc9c75e66148a9a850
context_sha256: 06796d6f3103c8d0344481f81ee664d5f16ce73b98fd604d7acd7356d2fb566e
generated_at: 2026-12-14T14:37:08.071918+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/forget-viewer-queries-shop.spec.ts

## Purpose
Unit spec for `forgetQueriesOnViewerChange` against the `products` module's store. It checks that when the session viewer changes (e.g. sign-out followed by another sign-in in the same tab), cached product data and the language manifest are dropped and refetched. The reason is that the cache scope is the language, not the person, so a staff member's draft-language text and admin-only rows must not leak to the next viewer. It lives apart from the core spec so the core spec survives a build without `products` (marked `// requires-module: products`).

## Key elements
- `wireModulesIntoCore()` – called at load to wire modules into the core app.
- `vi.mock('@/infrastructure/http')` – replaces `orvalMutator` with a `vi.fn()`, so the transport is fully stubbed.
- `row(tag, active)` – builds a locale manifest row via `aLanguage` (frontend app, `dynamic` source).
- `manifest` – mutable `{ rows }` object that the stubbed `/locales` response reads from, so tests can change it mid-test.
- `answer()` – installs the mock transport. `/locales` returns `{ locales, default: 'en', fallback: 'en' }`, and any other URL returns `aProduct({ title: 'T', price: '1.00' })`. Responses go through `parseOrvalFixture(method, url, body)`.
- `reads(url)` – counts the calls to `orvalMutator` made for a given URL.
- `become(id)` – sets the session store's `viewer` to a stub viewer to simulate a sign-in.
- Tests (in the `forgetQueriesOnViewerChange · products` suite):
  - **forgets the cached products** – after the viewer changes, `store.products` is `{}`.
  - **refetches what a mounted watcher shows** – with `store.watchProduct` running in an `effectScope`, a viewer change triggers exactly one more read of `/products/p1` and `products.p1` is repopulated.
  - **refetches the language manifest** – after a viewer change, `fetchTranslationLocales` hits `/locales` again (2 reads total) and `translationLocales` shows the new `en` and `fr` rows.

## Relationships
- `src/infrastructure/http/index.ts` – its `orvalMutator` export is mocked, so no real HTTP is made.
- `src/modules/products/tests/product-fixtures.ts` – supplies `aProduct`.
- `tests/support/unit/fixtures-locales.ts` – supplies `aLanguage`.
- `tests/support/unit/orval-fixture-schema.ts` – supplies `parseOrvalFixture`, which wraps the mocked responses.
- `tests/support/stub.ts` – supplies `asStub`, used for the viewer and the router stub (`currentRoute: ref({ meta: {} })`).
- `tests/support/unit/wire-modules.ts` – supplies `wireModulesIntoCore`.
- `tests/support/e2e/action-table.ts` – a graph neighbor, but the file does not import it directly.

## Notes
- `beforeEach` creates a fresh Pinia, clears the mocks, resets `manifest.rows` to just `en`, reinstalls the transport mock, and registers `forgetQueriesOnViewerChange` with a stub router. Each test therefore starts with an isolated store and watcher.
- The first viewer change happens through `become('a')` before any fetch. The tests then switch to `become('b')` to trigger the forgetting.
- The mounted-watcher test stops its `effectScope` manually at the end (`scope.stop()`).
