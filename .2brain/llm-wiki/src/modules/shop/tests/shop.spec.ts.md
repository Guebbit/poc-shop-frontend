---
source: src/modules/shop/tests/shop.spec.ts
generated_at: 2026-12-19T11:44:10.519298+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/shop.spec.ts

## Purpose
Vitest spec for the `shop` module's store. It pins down the contract stated in the file header: one request no matter how many readers ask, empty until the data is known, retried after a failure, and never a guessed default. It also covers the `shopToday` date helper.

## Key elements
- **`vi.mock('@api')`**: keeps the real exports and replaces `getShop` with a `vi.fn()`.
- **`vi.mock('@/infrastructure/utils/logger.ts')`**: stubs the logger with `{ error: vi.fn() }`.
- **`answering(overrides)`**: a thin wrapper around `aShop` that builds the value `getShop` resolves to.
- **`beforeEach`**: calls `resetShop()` and `mockReset()` on `getShop`, so each test starts with an empty store and a clean mock.
- **`describe('the shop store')`** checks that:
  - `shopCurrency` is `''` and `shipToCountries` is `[]` before any load, with no guessed EUR.
  - After `loadShop()`, the store holds the currency and ship-to countries the API reported. The test uses JPY and `['JP']`.
  - Concurrent and repeated `loadShop()` calls make a single `getShop` call.
  - If `getShop` rejects, `loadShop()` never rejects, the currency stays empty, and the next call asks again and succeeds.
  - `shopModule.setup()` triggers a load at boot. The test expects `getShop` to be called once and the currency to be `CHF`.
- **`describe('shopToday')`**: an `it.each` table that passes a `Date` and a time zone to `shopToday` and expects a `YYYY-MM-DD` string.
  - `2026-12-15T23:30:00Z` gives `2026-12-16` in Europe/Rome and `2026-12-15` in UTC.
  - `2026-12-31T23:30:00Z` gives `2027-01-01` in Europe/Rome.

## Relationships
- **`../shop`** (`src/modules/shop/shop.ts`): the code under test. It supplies `loadShop`, `resetShop`, `shipToCountries`, `shopCurrency` and `shopToday`.
- **`../module`** (`src/modules/shop/module.ts`): the default export `shopModule` is imported, and its `setup()` is called to check the boot-time load.
- **`./shop-fixtures.ts`**: supplies `aShop`, the builder for fake shop API responses.
- **`@api`**: its `getShop` is mocked, so no real network calls happen.

## Notes
- `shopCurrency` and `shipToCountries` are read through `.value`, so they are reactive refs or computed values.
- The failure test uses `mockRejectedValueOnce`, then switches to `mockResolvedValue` to show the retry. The logger is mocked, so an error logged on failure would not print.
- The `shopToday` cases cross a day or year boundary, so they check that the date follows the shop's time zone rather than UTC.
