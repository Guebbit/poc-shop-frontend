---
source: src/modules/observability/use-realtime-observability.ts
source_sha256: 2524b1a46712edee3b5ec3c7aad18bff2025737644d91a29a01f27b718851750
context_sha256: 2202a49a3fff0045e47866ff3cf8bcb83033575fbffb3248c6471894e9fdb8a2
generated_at: 2026-12-14T11:49:26.067395+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/use-realtime-observability.ts

## Purpose
A Vue composable that manages a single SSE connection feeding the observability dashboard. `connect` opens the stream and routes each typed event into the realtime Pinia store. `disconnect` tears the stream down. The client is held at module level, so re-mounting a consuming component never opens a second stream.

## Key elements
- `useRealtimeObservability()` is the exported composable. It returns `...storeToRefs(store)` (status, latest payloads, feed, last error) plus `connect` and `disconnect`.
- `connect()` closes any existing client and sets status to `connecting`. It then creates a client with `createSseClient(sseEndpoint(), OBSERVABILITY_EVENT_NAMES, handlers)`.
  - `onOpen` sets status to `open`.
  - `onError` sets status to `error` and sets the error message `'SSE connection error'`.
  - `onEvent` dispatches on the event name:
    - `observability.metrics.snapshot` calls `setSnapshot` and then `addEntry` with kind `snapshot`.
    - `observability.metrics.updated` calls `setUpdate` and then `addEntry` with kind `update`.
    - Any other event is treated as a heartbeat: `setHeartbeat` and `addEntry` with kind `heartbeat`.
    - Feed entry ids have the form `<kind>-<payload.timestamp>`.
- `disconnect()` closes the client, clears `activeClient` and sets status to `closed`. It is safe to call when nothing is open.
- `activeClient` (not exported) is the module-level singleton client.
- `OBSERVABILITY_EVENT_NAMES` (not exported) is `Object.values(OBSERVABILITY_CHANNELS)` from `@types`. This is the per-stream constant, used because the contract's flat event list includes other streams' events.
- `sseEndpoint()` (not exported) resolves the stream URL. Its priority order is:
  1. Runtime `API_SSE`.
  2. If a runtime `API_URL` override exists, `${instance.defaults.baseURL}/observability/events`.
  3. `VITE_API_SSE`.
  4. A URL derived from the REST `baseURL`.

## Relationships
- `./store` provides `useObservabilityRealtimeStore`. The composable calls its actions (`setStatus`, `setError`, `setSnapshot`, `setUpdate`, `setHeartbeat`, `addEntry`) and re-exposes its state via `storeToRefs`.
- `src/modules/observability/views/RealtimePlayground.vue` is the neighbor view that consumes the composable's `connect`/`disconnect` and refs.
- `src/modules/observability/tests/use-realtime-observability.spec.ts` is the spec for this composable.
- `src/modules/observability/index.ts` is the module's barrel file and is a neighbor in the dependency graph.
- External dependencies are `@/infrastructure/create-sse-client`, `@/infrastructure/http/client` (the axios `instance`, for `baseURL`), `@/infrastructure/runtime-config` (`runtimeValue`) and `OBSERVABILITY_CHANNELS` from `@types`.

## Notes
- The singleton is shared across every caller of the composable, so a `connect()` from any component replaces the active stream.
- Heartbeat is the fallback branch of `onEvent`. Any event name other than snapshot or updated is stored as a heartbeat.
- A runtime `API_URL` override is checked before the build-time `VITE_API_SSE`. This lets one built bundle reach a different backend per e2e shard or container.
- The final fallback is derived from the REST base URL, never hardcoded. An empty value therefore never opens an `EventSource` against the page itself.
