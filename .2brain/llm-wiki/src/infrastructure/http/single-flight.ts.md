---
source: src/infrastructure/http/single-flight.ts
source_sha256: 8525c0af47e1bee1ead71b18e8047c675bda0f5b0eb46bfb891364437d824fb6
context_sha256: 9b34c4341bd85f2d53ac9fafea5593b10bb488fe50604a69cdca698a88f4c798
generated_at: 2026-12-14T09:59:33.364236+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/single-flight.ts

## Purpose
Provides a small utility that de-duplicates concurrent async operations. When several callers trigger the same operation while an attempt is still running, they all join that one in-flight promise instead of each starting their own. The module doc names two intended uses: the session credential's token renewal (`onUnauthorized`) and the reauth prompt in `step-up.ts`.

## Key elements
- `singleFlight<T>(start: () => Promise<T>): () => Promise<T>` is the only export. It wraps `start` and returns a zero-argument function with the same result type.
  - While a call is pending, every invocation returns the same promise.
  - The cached promise is cleared in a `.finally()` handler, so the next call after settlement (resolved or rejected) calls `start` again.

## Relationships
- `step-up.ts`: the module doc names its reauth prompt as a consumer of this pattern, so that concurrent callers share one prompt.
- `interceptors.ts`: no direct interaction is visible in this file. The doc refers to token renewal via `onUnauthorized`, which is the kind of hook an HTTP interceptor would call, but that link is not shown here.

## Notes
- Rejections are shared too. Every caller that joined a failing attempt receives the same rejection, and nothing is cached afterwards, so the following call retries.
- State lives in the closure of each `singleFlight(...)` call, so each wrapped function has its own independent in-flight slot.
- Arguments and results are not keyed. The wrapper takes no arguments, so it only suits operations that are the same for every caller.
