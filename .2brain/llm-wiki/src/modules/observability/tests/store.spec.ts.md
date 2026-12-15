---
source: src/modules/observability/tests/store.spec.ts
source_sha256: 303d4ef9361504b99b86841212a957cd5febd03fc81248ead268fe5621d74b34
context_sha256: 2c8e9b06750cbe71799c8ffbd8b51661b8d5e91688abc92aa2991f7bc9939929
generated_at: 2026-12-14T11:48:21.071471+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/store.spec.ts

## Purpose
Unit tests for the actions and initial state of the realtime observability Pinia store (`useObservabilityRealtimeStore`). Each test runs against a fresh Pinia instance, so state doesn't carry over between tests.

## Key elements
- `makeSnapshot(timestamp)`: helper that builds a minimal valid `MetricsSnapshotEvent`. It uses fixed values for uptime, memory, HTTP counters and SSE client count, and takes only the timestamp as a parameter.
- `beforeEach`: calls `setActivePinia(createPinia())` to reset the store between tests.
- Test cases:
  - **Initial state:** `status` is `'idle'`. `latestSnapshot`, `latestUpdate`, `latestHeartbeatAt` and `lastError` are all unset (asserted with `toBeUndefined`).
  - **`setStatus`:** moves the status to `'connecting'` and then `'open'`.
  - **`setSnapshot`:** stores the payload in `latestSnapshot`.
  - **`setUpdate`:** stores the payload in `latestUpdate`.
  - **`setHeartbeat`:** stores only the payload's `timestamp` in `latestHeartbeatAt`. It leaves `latestSnapshot` and `latestUpdate` unset.
  - **`setError`:** stores the message in `lastError`.
  - **Overwrite:** calling `setSnapshot` twice leaves the second snapshot as `latestSnapshot`.

## Relationships
- Imports `useObservabilityRealtimeStore` from `../store`, which resolves to `src/modules/observability/store.ts`. This is the only code under test.
- Imports the `MetricsSnapshotEvent` type from `@types` to type the test fixtures.

## Notes
- The heartbeat test passes a full `MetricsSnapshotEvent` to `setHeartbeat`, but only asserts that the timestamp is recorded.
- The tests cover state and actions only. They don't exercise any SSE connection or network behavior.
