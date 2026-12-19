---
source: src/infrastructure/http/single-flight.ts
source_sha256: 8525c0af47e1bee1ead71b18e8047c675bda0f5b0eb46bfb891364437d824fb6
context_sha256: 1a42b79fabd7367ac064940143b1aa65dd28baad9105798691a78dd398caa43e
generated_at: 2026-12-19T11:03:22.764934+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/single-flight.ts

## Purpose
Provides a small utility that de-duplicates concurrent async operations. When several callers trigger the same operation while an attempt is still running, they all share that one in-flight promise instead of each starting a new one. The module doc names two users of this pattern: the session credential's token renewal (`onUnauthorized`) and the reauth prompt in `step-up.ts`.

## Key elements
- `singleFlight<T>(start: () => Promise<T>): () => Promise<T>` is the only export.
  - It returns a zero-argument function that has the same result type as `start`.
  - The first call invokes `start()` and stores the promise.
  - Calls made while that promise is pending get the same stored promise back.
  - When the promise settles, whether it resolves or rejects, a `.finally` clears the stored promise. The next call then starts a fresh attempt.

## Relationships
- `src/infrastructure/http/step-up.ts`: the module doc names it as a consumer. Its reauth prompt needs concurrent callers to join one attempt.

## Notes
- State is held in a closure, so each `singleFlight(...)` wrapper has its own independent in-flight slot.
- Rejections are not cached. The slot clears on failure too, so a later call retries.
- Callers share the same promise, so they all see the same result or the same rejection for that attempt.
- Arguments are not supported, because the wrapper takes none and `start` takes none.
