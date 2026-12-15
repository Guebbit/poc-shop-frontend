---
source: tests/unit/infrastructure/create-sse-client.connection.spec.ts
source_sha256: 211efe7ff42b358833fa5d8068e4f08a02a250258a36a1b0ff54bf3131795c88
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:43:42.343970+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/create-sse-client.connection.spec.ts

## Purpose
Vitest unit tests for `createSseClient` (imported from `@/infrastructure/create-sse-client`). They cover how the client handles `EventSource` connection events: open and error callbacks, closing through the returned handle, and reconnecting with growing waits when the browser permanently closes a connection. The file is tagged `// requires-module: none`.

## Key elements
- **`EventSourceMock`**: a stand-in for the browser `EventSource`. It records listeners per event name via `addEventListener`, fires them with `emit(eventName, event)`, and exposes `readyState` (initially 0) and a `close` spy (`vi.fn()`).
- **`source`**: a module-level variable holding the most recently constructed mock. `beforeEach` stubs the global `EventSource` with a `vi.fn` that returns a new `EventSourceMock` on each `new EventSource()` call and assigns it to `source`. It also calls `vi.resetModules()`.
- **`closeForGood()`**: a helper that sets `source.readyState = 2` (CLOSED) and emits an `error` event, simulating the browser giving up on the connection.
- **Basic tests**:
  - `onOpen` is called once when `open` is emitted.
  - `onError` receives the error event.
  - `client.close()` calls the underlying `source.close` once.
- **Reconnect suite** (`when the browser gives up on the connection`, using fake timers):
  - A new source opens after 1 s, then 2 s, then 4 s. The tests check the boundaries (999 ms and 1999 ms produce no new source).
  - The waits start again from 1 s after a connection opens.
  - The wait stays at its maximum. After 8 closures with 30 s advances, `EventSource` has been constructed 9 times.
  - An error while `readyState` is 0 (the browser is still retrying) triggers no new source, even after 60 s.
  - After `client.close()`, no new source opens, and the current source's `close` has been called.

## Relationships
No graph neighbors. The file only uses `vitest` and dynamically imports the module under test, `@/infrastructure/create-sse-client`. It never uses a real `EventSource`.

## Notes
- Each test imports the module dynamically after `vi.resetModules()`, so every test evaluates the module fresh.
- The `EventSource` stub is a `function`, not an arrow function, so it can be called with `new`. Returning an object from it makes that object the result.
- The tests call `createSseClient(url, [], handlers?)`. The second argument is an empty array in every test, and the tests never say what it is for.
- The longest wait is not checked directly. The "stays at the longest wait" test only asserts the total number of connection attempts after repeated 30 s advances.
