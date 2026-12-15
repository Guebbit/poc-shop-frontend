---
source: src/infrastructure/utils/single-flight.ts
source_sha256: 65d4a367f6fd272ea351f384e2ddb7eeec4ef95aa6686490367f26d9f906c6a0
context_sha256: fa751adc08443f1e3a479d1267e436125d31fec12f084c8bbb14239cf8931bcc
generated_at: 2026-12-14T10:04:00.413142+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/single-flight.ts

## Purpose
Provides `singleFlight`, a small guard that drops a repeat call to an async handler while the first call is still unsettled. It exists for confirm-then-write handlers: the dialog store queues questions, so two quick presses on a trigger would ask twice and then write twice. `:disabled="loading"` cannot prevent this alone, because the attribute only updates on the next render.

## Key elements
- `singleFlight(action)`: wraps an async action and returns a guarded handler with the same arguments.
  - If a previous call is still running, the new call returns `undefined` and the action is not invoked.
  - Otherwise it sets an internal `running` flag and calls `action` with the arguments passed straight through.
  - It returns the action's promise with `.finally()` attached, so the guard is released on both success and failure.
  - If `action` returns a falsy value (it may return `undefined` instead of a promise), the guard is released immediately and `undefined` is returned.
- Generic types: `TArguments` and `TResult`. The result type is `Promise<TResult | undefined> | undefined`.

## Relationships
- `src/modules/delivery/components/FulfillmentOrderCard.vue` is a neighbor in the dependency graph. It is the kind of UI component this guard is meant for, wrapping a whole confirm-then-write handler.

## Notes
- Guard the WHOLE handler (confirmation plus write), not only the write. Otherwise the confirmation dialog can still be queued twice.
- The `running` flag is per wrapper instance, held in a closure. Each `singleFlight(...)` call has its own independent guard.
- Dropped calls return `undefined`, not a rejected promise, so callers cannot tell a dropped call from an action that produced no promise unless they check.
- The flag is set synchronously, so it takes effect immediately, before any re-render.
