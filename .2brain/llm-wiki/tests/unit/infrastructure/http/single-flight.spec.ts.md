---
source: tests/unit/infrastructure/http/single-flight.spec.ts
generated_at: 2026-12-19T12:20:55.295402+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/single-flight.spec.ts

## Purpose
Unit tests for `singleFlight()`, the module under test at `src/infrastructure/http/single-flight.ts`. They verify that concurrent callers share one in-flight promise, and that a later call starts a new attempt once the earlier one has settled. The module comment says the session credential's `onUnauthorized` and a `step-up.ts` module rely on this behavior to de-duplicate recovery from a 401.

## Key elements
- **`describe('singleFlight')`** is the only suite. It uses Vitest (`describe`, `it`, `expect`, `vi`).
- **Overlapping callers share one promise.** `wrapped()` is called twice before the first call settles. The `vi.fn` start function runs once, and both callers resolve to `'ok'`.
- **New attempt after settlement.** `wrapped()` is awaited, then called again. The start function has run twice.
- **New attempt after rejection.** The first attempt rejects with `Error('nope')`. A later call runs the start function again and resolves to `'ok'`, so `attempt` is 2. This shows a rejection does not leave the wrapper stuck.

## Relationships
The file has no graph neighbors. Its only import is `singleFlight`, from the module under test (imported via the `@/infrastructure/http/single-flight.ts` alias). The header comment mentions the session credential's `onUnauthorized` and `step-up.ts` as consumers of this behavior, but the tests do not import or exercise them.

## Notes
- The tests return promise chains instead of using `async`/`await`.
- The suite does not cover a rejection shared between concurrent callers, or callers with arguments. It only checks no-argument start functions.
