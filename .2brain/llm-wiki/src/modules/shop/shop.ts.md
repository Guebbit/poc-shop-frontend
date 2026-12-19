---
source: src/modules/shop/shop.ts
source_sha256: 4246701f428c13c90f001f6e97ebd2fea32d56ced04fa3a2b33edcab54a8d28c
context_sha256: 517428b12f46217423f32706b70b71374e284dac13bf7ca6522a56660a4f52d3
generated_at: 2026-12-19T11:43:44.133310+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/shop.ts

## Purpose
Loads the shop record once from `GET /shop` (via `getShop`) and keeps it in module-level Vue refs. The record holds the currency, the countries the shop ships to, the time zone and the backorder promise. It holds shop settings only. Who runs the site comes from `GET /config` (`operator`), which the core reads. Everything is empty or `undefined` until the load resolves.

## Key elements
- `loadShop()`: fetches the shop once and shares one in-flight or settled promise between callers. On failure it logs and resolves `undefined`, and the next call retries. It never rejects.
- `shopRecord`: read-only view of the whole record, `undefined` until loaded.
- `shopCurrency`: computed ISO 4217 code, `''` while unknown. It has no guessed default, so a wrong currency is never shown silently.
- `shopMinorUnits`: computed decimal places of the currency (EUR 2, JPY 0, KWD 3), `undefined` while unknown. Only price inputs need it.
- `shipToCountries`: computed list of countries the shop ships to. It is `[]` while unknown, which the address form reads as "unrestricted".
- `backorderPromiseDays`: computed days promised when a backorder has no restock date, `undefined` while unknown.
- `shopTimeZone`: computed IANA zone, `''` while unknown.
- `shopToday(instant, timeZone)`: returns the `YYYY-MM-DD` calendar day of an instant in a zone. It uses `Intl.DateTimeFormat('en-CA')`, and an empty zone falls back to the browser's.
- `resetShop()`: clears the record and the cached promise. It exists for tests.

## Relationships
- Imports `getShop` from `@api` and the `Shop` type from `@types`.
- Uses `logger` from `src/infrastructure/utils/logger.ts` to log load failures.
- `src/modules/shop/index.ts` and `src/modules/shop/module.ts` are its module-level neighbors in the shop module.
- `src/modules/shop/tests/reset-shop.ts` and `src/modules/shop/tests/shop.spec.ts` are the test-side neighbors. They exercise this module and rely on `resetShop` to clear its shared state between cases.

## Notes
- State is module-level, so it is shared across all consumers and persists until `resetShop()` is called.
- A failed load clears `loading`, so retries are possible. A successful load is cached for good.
- `shopToday` produces a machine-format string for comparison with plain `YYYY-MM-DD` days, not for display. An ESLint `no-restricted-properties` exception marks this.
- Callers that need the data to render should await `loadShop()`. Callers that only label a figure can read `shopCurrency` directly.
