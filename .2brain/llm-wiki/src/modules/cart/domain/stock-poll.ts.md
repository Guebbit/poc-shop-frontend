---
source: src/modules/cart/domain/stock-poll.ts
source_sha256: 9429ff09a42eef1e1167f31f7aa784e801edf755742310e124426d8d74853f3a
context_sha256: 0a476c7684157b632d31fcc5601eda7abdf0e62d8d1d17059a5162174725f55e
generated_at: 2026-12-14T10:51:37.227658+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/stock-poll.ts

## Purpose
Defines the one rule for the cart stock poll: how a configured "every N seconds" value becomes a timer delay. It is pure, so it reads no environment and starts no timer. The poll is opt-in. Any value that is not a plain positive whole number of seconds means "off", and no default is guessed.

## Key elements
- `stockPollIntervalMs(raw: string | undefined): number | undefined`: Takes the raw knob (`VITE_CART_STOCK_POLL_SECONDS`) and returns the delay in milliseconds, or `undefined` for "no polling".
  - The input is trimmed. It must match `/^\d+$/`, so forms like `'0x10'`, `'1e1'` and `'+5'` that `Number` would accept are rejected.
  - Returns `undefined` for unset, blank, `0`, negative, fractional or non-numeric input.
  - Returns `undefined` if seconds × 1000 exceeds `MAX_TIMER_MS`.
- `MAX_TIMER_MS` (private, `2_147_483_647`): The longest delay a browser timer honours, a signed 32-bit millisecond count. Beyond it the timer fires immediately, so a poll meant to be rare would hammer the server.

## Relationships
- `src/modules/cart/composables/use-cart-stock-poll.ts` is the neighbor that handles the polling itself. This file only supplies the interval rule.
- `src/modules/cart/domain/index.ts` is the domain module's index and sits next to this file in the graph.
- `src/modules/cart/tests/stock-poll-interval.spec.ts` is the spec covering the interval parsing.

## Notes
- `undefined` means "polling disabled". Callers must treat it as off rather than substitute a default.
- Over-long values are disabled, not clamped to the maximum.
