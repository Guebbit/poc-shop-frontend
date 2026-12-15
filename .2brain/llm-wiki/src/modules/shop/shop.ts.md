---
source: src/modules/shop/shop.ts
source_sha256: 2f64a988a7046cc01b5180d950cea689aef0187da6044f5f4b671ba2238625ac
context_sha256: 517428b12f46217423f32706b70b71374e284dac13bf7ca6522a56660a4f52d3
generated_at: 2026-12-14T12:44:20.186830+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/shop.ts

## Purpose
Holds the shop's own settings (currency, ship-to countries, time zone, backorder promise), read once from `GET /shop` via `getShop()` and kept in module-level Vue refs. It is the shop-level source of truth for things like the currency a price input is sized from before any resource carries its own. It does not cover who operates the site; that comes from `GET /config` (`operator`) and is read by the core.

## Key elements
- `loadShop()`: loads the shop once. Concurrent and repeated callers share a single in-flight or settled promise. It resolves with the `Shop` record, or `undefined` on failure, and never rejects.
- `shopRecord`: read-only view of the whole record. It is `undefined` until loaded.
- `shopCurrency`: computed ISO 4217 code, or `''` while unknown. It deliberately has no default, because a guessed `EUR` would give wrong prices.
- `shopMinorUnits`: computed decimal places of the currency (EUR 2, JPY 0, KWD 3), or `undefined` while unknown. Only price inputs need it.
- `shipToCountries`: computed list of countries the shop ships physical orders to. It is `[]` while unknown, which the address form reads as "unrestricted".
- `backorderPromiseDays`: computed days promised when a backorder has no restock date, or `undefined`.
- `shopTimeZone`: computed IANA time zone (e.g. `Europe/Rome`), or `''` while unknown.
- `resetShop()`: clears the record and the cached promise. It exists for tests.

## Relationships
- Calls `getShop` from `@api` and uses the `Shop` type from `@types`.
- Imports `logger` from `src/infrastructure/utils/logger.ts` and uses it to log load failures, prefixed `[Shop]`.
- `src/modules/shop/tests/reset-shop.ts` and `src/modules/shop/tests/shop.spec.ts` are the test-side neighbors. `resetShop` is there so tests, which share this module's state across cases, can start clean.
- `src/modules/shop/index.ts` and `src/modules/shop/module.ts` are the module's other files in the dependency graph. Their contents are not shown here.

## Notes
- Callers that need a value to render should await `loadShop()`. Callers that only label a figure can read the computed refs, which are empty until the load finishes.
- A failed load is logged, leaves the state empty, and clears the cached promise, so the next `loadShop()` call retries. The comments attribute failure to the network, since the endpoint is public.
- A successful load stays cached for the life of the module, until `resetShop()` is called.
- Promised backorder days arrive already resolved on the shop's calendar, so `shopTimeZone` is not needed to interpret them. It only names which calendar a day belongs to.
