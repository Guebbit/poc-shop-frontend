---
source: src/modules/cart/tests/stock-poll-interval.spec.ts
source_sha256: 71b230342ad0b807476f0ed4c15778503952a671b29adeab54e8efb310108790
context_sha256: 40b35c7d5363beb0115634bc1a535ed25c8fd95f7b9734a3508a8bb779e475c0
generated_at: 2026-12-14T11:04:53.955470+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/stock-poll-interval.spec.ts

## Purpose
Vitest spec that pins down how `VITE_CART_STOCK_POLL_SECONDS` is interpreted by `stockPollIntervalMs`. A positive whole number of seconds enables the cart stock poll (returned as milliseconds). Any other value, however spelled, leaves it off (`undefined`).

## Key elements
- `describe('stockPollIntervalMs')`, with two parameterized `it.each` tables:
  - **Accepted values:** `'1'` → 1000, `'30'` → 30_000, `' 5 '` → 5000 (surrounding whitespace is tolerated), `'2147483'` → 2_147_483_000.
  - **Rejected values (return `undefined`):**
    - unset, empty, and blank strings
    - `'0'` and `'-5'`
    - fractional (`'2.5'`)
    - non-numeric text (`'often'`, `'30s'`)
    - `'Infinity'` and `'NaN'`
    - hexadecimal (`'0x10'`)
    - exponent form (`'1e1'`)
    - explicitly signed (`'+5'`)
    - `'2147484'`, which is too large for a timer (the test name notes it would fire at once)

## Relationships
- Imports `stockPollIntervalMs` from `../domain` (`src/modules/cart/domain/index.ts`). That index is the public entry point, and the function is presumably implemented in the neighbor `src/modules/cart/domain/stock-poll.ts`.
- The spec only exercises the function. It does not read the environment variable itself, so the function takes the raw string as input.

## Notes
- The upper bound is 2,147,483 seconds. Its millisecond value, 2,147,483,000, stays below the 32-bit signed limit of 2,147,483,647 ms, which is the usual `setTimeout` maximum. One second more is rejected.
- Only plain decimal digit strings, optionally padded with whitespace, are valid.
