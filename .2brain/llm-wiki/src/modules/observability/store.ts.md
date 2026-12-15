---
source: src/modules/observability/store.ts
source_sha256: 6246f64eda730a920977f7e134f85c234d504aa90fa660e806731fed68ab3ca7
context_sha256: 4a35caf420d889bcc2ed362ed66b80e08c2f7d43c696344ab18a5123473013b1
generated_at: 2026-12-14T11:46:00.341575+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/store.ts

## Purpose
Pinia store (`observability-realtime`) holding the live SSE state for the observability dashboard: connection status, the latest snapshot and update payloads (kept separately), the latest heartbeat timestamp, a capped event feed, and the last error. It is pure state plus setters. The connection itself lives in `use-realtime-observability.ts`, which calls these actions.

## Key elements
- `useObservabilityRealtimeStore`: the exported setup-style Pinia store.
- State refs:
  - `status`: a `RealtimeConnectionStatus`, initially `'idle'`.
  - `latestSnapshot`: the full `MetricsSnapshotEvent` sent when the stream opens.
  - `latestUpdate`: the most recent incremental `MetricsSnapshotEvent`.
  - `latestHeartbeatAt`: timestamp string of the last heartbeat.
  - `entries`: array of `RealtimeMetricsEntry`.
  - `lastError`: the last error message.
- Actions:
  - `setStatus`, `setSnapshot`, `setUpdate`, `setError`: each overwrites its matching state ref.
  - `setHeartbeat`: stores only the event's `timestamp`.
  - `addEntry`: appends to `entries` and keeps only the last 100.

## Relationships
- `src/modules/observability/use-realtime-observability.ts` is the consumer that drives the store. It calls the setters as stream events arrive.
- `src/modules/observability/types.ts` supplies `RealtimeConnectionStatus` and `RealtimeMetricsEntry`.
- `MetricsSnapshotEvent` is imported from the `@types` alias.
- `src/modules/observability/index.ts` and the two spec files (`src/modules/observability/tests/store.spec.ts`, `src/modules/observability/tests/use-realtime-observability.spec.ts`) are neighbors in the graph. The store's content shows no direct interaction with them beyond them being its module sibling and tests.

## Notes
- `addEntry` replaces the array (`[...entries, entry].slice(-100)`) instead of mutating it. The 100-entry cap stops a long-lived stream from growing without bound.
- `setHeartbeat` takes a `MetricsSnapshotEvent` and keeps only its `timestamp`. The timestamp lets a quiet-but-open stream be told apart from a stalled one.
- Snapshot and update are stored in separate refs, so a new update does not overwrite the initial snapshot.
- The store only records state. It does not clear `lastError`, reset `entries`, or manage the connection.
