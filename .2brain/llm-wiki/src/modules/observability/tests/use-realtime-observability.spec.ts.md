---
source: src/modules/observability/tests/use-realtime-observability.spec.ts
source_sha256: de4dc1419bc0bf113a93508fbd3081f44a10b75b81fede37ccdef7c0135c3e83
context_sha256: 9c9aa4e1cee478099d6914a02dd6558d461d6677e20859ab8fdbe8dd0d5b7ccc
generated_at: 2026-12-14T11:49:09.986444+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/use-realtime-observability.spec.ts

## Purpose
Unit tests for the `useRealtimeObservability` SSE composable behind the observability dashboard. The tests mock `createSseClient` instead of using a real `EventSource`. They cover the wiring: which URL is opened, which store action each event name reaches, and whether the module-level singleton is closed before a second connection replaces it. The SSE transport is tested in `tests/unit/infrastructure/create-sse-client.connection.spec.ts` and `create-sse-client.events.spec.ts`.

## Key elements
- **`close` / `createSseClient` mocks**: `vi.fn` mocks shared by every fake client. `createSseClient` declares unused parameters so that `mock.calls` is typed and assertions on the URL, event names and callbacks type-check. `vi.mock('@/infrastructure/create-sse-client')` routes the composable to it.
- **`makeEvent(timestamp)`**: builds a minimal `MetricsSnapshotEvent` payload.
- **`loadComposable()`**: calls `vi.resetModules()`, then dynamically imports `../use-realtime-observability` and `../store`. It returns `useRealtimeObservability` and `useObservabilityRealtimeStore` from the same fresh module graph.
- **`lastCallbacks()`**: returns the `SseClientCallbacks` passed to the most recent `createSseClient` call. Tests use it to simulate `onOpen`, `onError` and `onEvent`.
- **`connect` tests**:
  - The URL comes from `VITE_API_SSE`, and the event-name set is the three `observability.*` events (heartbeat, metrics.snapshot, metrics.updated), compared sorted.
  - If `VITE_API_SSE` is unset, the URL falls back to `<VITE_API_URL>/observability/events`.
  - A runtime `globalThis.__APP_CONFIG.API_URL` derives the URL when `VITE_API_SSE` is unset.
  - A runtime `API_URL` override beats a build-time `VITE_API_SSE`.
  - A runtime `API_SSE` beats a build-time `VITE_API_SSE`.
  - The store status is `connecting` right after `connect()`.
  - A second `connect()` closes the previous client, so `close` is called once and `createSseClient` twice.
- **transport callbacks tests**: `onOpen` sets status `open`. `onError` sets status `error` and `lastError` to `'SSE connection error'`.
- **event routing tests**:
  - `observability.metrics.snapshot` sets `latestSnapshot` and appends a `snapshot-<timestamp>` entry.
  - `observability.metrics.updated` sets `latestUpdate` and appends an `update-<timestamp>` entry.
  - `observability.heartbeat` sets `latestHeartbeatAt` to the payload timestamp and appends a `heartbeat-<timestamp>` entry.
  - Each case also asserts that the other `latest*` fields stay undefined.

## Relationships
- **`../use-realtime-observability`**: the unit under test. It is imported dynamically after each module reset.
- **`../store`**: provides `useObservabilityRealtimeStore`, a Pinia store. Tests read `status`, `lastError`, `latestSnapshot`, `latestUpdate`, `latestHeartbeatAt` and `entries` to check the composable's effects. A fresh Pinia is set up in `beforeEach`.

## Notes
- The module re-import on every case is required. `activeClient` is module-scoped, so reusing the module would carry an open connection between tests and make the reconnect assertions pass for the wrong reason.
- URL resolution order, as the tests show: runtime `API_SSE`, then runtime `API_URL`, then build-time `VITE_API_SSE`, then build-time `VITE_API_URL`. The runtime `API_URL` over build-time `VITE_API_SSE` case exists because of a real e2e bug. Each shard's build bakes in the same `VITE_API_SSE`, and only the runtime `API_URL` override says which backend to use.
- Tests that set `__APP_CONFIG` delete it in `.finally(...)`. `VITE_*` values are set with `vi.stubEnv`.
- The heartbeat test is titled "treats anything else as a heartbeat". The tests show the snapshot branch returning early so a snapshot never reaches the heartbeat branch.
