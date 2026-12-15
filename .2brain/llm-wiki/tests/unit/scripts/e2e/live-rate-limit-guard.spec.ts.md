---
source: tests/unit/scripts/e2e/live-rate-limit-guard.spec.ts
source_sha256: c7e8cdc62bba607b2661d116aede3e2870e631ef1cb88edae9d00c53252bc1f8
context_sha256: 2bb191c78bf69f534f29d970cedb4c3f50c247987c637fc4b7d96d780e539ec9
generated_at: 2026-12-14T14:59:45.174934+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/live-rate-limit-guard.spec.ts

## Purpose
Vitest unit spec for `assertLiveRateLimitStore` from `scripts/e2e/live-rate-limit-guard.ts`. The guard exists to fail a live e2e run up front when no Redis URL is configured for the rate limiter. Otherwise the run would start, the reseed could not clear the counters, and a card journey would hit a 429 hours later. The guard reports the problem before the first spec runs.

## Key elements
- `describe('assertLiveRateLimitStore')` contains four cases, each calling `assertLiveRateLimitStore(isLive, redisUrl)`:
  - Live run with `undefined` URL: throws an error matching `/NODE_RATE_LIMIT_REDIS_URL/`, so the message names the variable.
  - Live run with a blank URL (`'   '`): throws the same error.
  - Live run with `'redis://127.0.0.1:6379'`: does not throw.
  - Non-live (demo profile) run with `undefined` URL: does not throw.

## Relationships
- Imports and tests `assertLiveRateLimitStore` from `scripts/e2e/live-rate-limit-guard.ts`, via a relative path of four `../` segments. That is the only dependency besides `vitest`.

## Notes
- The first argument is a boolean for live versus demo. The test names say the demo profile is never asked for the Redis URL.
- Whitespace-only URLs count as missing.
- The tests check only that the error message matches the variable name `NODE_RATE_LIMIT_REDIS_URL`, not its full wording.
