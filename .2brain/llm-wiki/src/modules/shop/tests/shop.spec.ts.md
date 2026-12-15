---
source: src/modules/shop/tests/shop.spec.ts
generated_at: 2026-12-14T12:45:40.901147+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/shop.spec.ts

## Purpose
Vitest spec for the `shop` store. It pins down the module's contract: one request no matter how many readers ask, empty state until the data is known (no guessed default currency), and a retry after a failure.

## Key elements
- **Mocks**: `@api` is mocked with the real exports plus a stubbed `getShop`. The `@/infrastructure/utils/logger.ts` import alias is mocked with a stub `logger.error`.
- **`answering(overrides)`**: a thin wrapper around `aShop` that builds the value `getShop` resolves to.
- **`beforeEach`**: calls `resetShop()` and `mockReset()` on `getShop`, so tests don't share state.
- **Tests** (`describe('the shop store')`):
  - Before any load, `shopCurrency` is `''` and `shipToCountries` is `[]`.
  - After `loadShop()`, `shopCurrency` and `shipToCountries` hold what the API returned (JPY / `['JP']`). `loadShop()` resolves to the shop.
  - Concurrent calls (`Promise.all`) and a later repeated call produce only one `getShop` call.
  - If `getShop` rejects, `loadShop()` resolves without rejecting (the test asserts `toBeUndefined`). The currency stays `''`, and the next call asks again and succeeds.
  - `shopModule.setup()` triggers a load at boot. After it runs, `getShop` has been called once and `shopCurrency` is `'CHF'`.

## Relationships
- `src/modules/shop/shop.ts` (imported as `../shop`): provides `loadShop`, `resetShop`, `shipToCountries` and `shopCurrency`, which are the code under test.
- `src/modules/shop/module.ts` (imported as `../module`): the default export `shopModule` is exercised through its `setup()` hook.
- `src/modules/shop/tests/shop-fixtures.ts`: supplies `aShop` to build shop payloads.
- `@api`: `getShop` is the mocked network boundary.

## Notes
- `resetShop()` must run between tests because the store holds module-level state.
- The module-setup test calls `shopModule.setup()` and then `await loadShop()`. It expects exactly one `getShop` call, which shows that setup and the explicit load share the same request.
- The logger is mocked, so error logging on a failed load doesn't produce output. The spec doesn't assert on it.
