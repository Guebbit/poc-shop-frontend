---
source: tests/unit/infrastructure/create-sse-client.events.spec.ts
source_sha256: ea2c724cb0197abb88acfca3ffa4db9748cc22dd020129aaaed6062e543ccf87
context_sha256: 159984057f9844fca37dbd6aaf7afaabc64d951a6c022b5635045f60decf94c8
generated_at: 2026-12-14T14:43:54.719013+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/create-sse-client.events.spec.ts

## Purpose

Vitest unit tests for `createSseClient` (`@/infrastructure/create-sse-client`), covering how incoming named SSE events are parsed and dispatched to an `onEvent` callback. They also cover optional contract validation of frames against their AsyncAPI payload definitions.

## Key elements

- **`EventSourceMock`**: a minimal fake `EventSource`. It records listeners per event name, has an `emit(eventName, event)` helper that invokes them, a `readyState`, and a `close` spy.
- **`source`**: module-level variable holding the most recently constructed mock. The global stub reassigns it on every `new EventSource()`.
- **Top-level `beforeEach`**: creates a fresh mock and stubs the global `EventSource` with `vi.fn(function ...)` that returns the mock. It then calls `vi.resetModules()` so each test's dynamic `import()` re-evaluates the module.
- **Basic dispatch tests**:
  - A named event's JSON `data` is parsed and passed as `onEvent(eventName, payload)`.
  - Frames with invalid JSON are silently ignored.
  - `observability.metrics.snapshot`, `observability.metrics.updated` and `observability.heartbeat` dispatch independently and in order.
- **`with contract validation on` block**: sets `VITE_VALIDATE_RESPONSES=true` and uses a `VALID_METRICS` fixture shaped like `asyncapi.yaml`. Cases:
  - A conforming frame is forwarded.
  - A violating frame (`uptimeSeconds: 'soon'`) is dropped, and an error is logged with a message containing the field name.
  - With `PROD` and `VITE_CONTRACT_THROW=true` (e2e build), a violating frame is still dropped and logged.
  - With `PROD` and `VITE_CONTRACT_THROW` empty, a violating frame is logged but still forwarded, which the test says mirrors REST behavior.

## Relationships

- Imports `asStub` from `tests/support/stub.ts` to build partial `MessageEvent` objects (only `data`) typed as `MessageEvent`.

## Notes

- Tests load the module with dynamic `import()` after `vi.resetModules()` so env stubs (`vi.stubEnv`) and the global stub take effect on a fresh module evaluation.
- The `EventSource` stub must be a `function`, not an arrow, so it can be called with `new`. Returning an object makes that object the result.
- The `// requires-module: none` header is a marker at the top of the file. The file doesn't say what reads it.
