---
source: tests/unit/scripts/lighthouse/analytics-sink.spec.ts
source_sha256: 70a6a2bb325f304db5853b05e39f28232d16cee9f5cee12b2649147a866529b0
context_sha256: f7166570e44944733d2801c330e86d943ebc1ce231bb3930aac1fdb507686155
generated_at: 2026-12-14T15:04:25.948531+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/lighthouse/analytics-sink.spec.ts

## Purpose
Vitest unit tests for `startAnalyticsSink` from `scripts/lighthouse/analytics-sink.ts`. They check that the sink is a real loopback HTTP listener that answers analytics posts with nothing, serves an empty script, sends CORS headers, and fails clearly when its port is taken.

## Key elements
- **`beforeEach` passthrough**: registers an MSW handler on the shared `server`. It matches `http://127.0.0.1:<port>/...` and calls `passthrough()`, so real requests to the loopback sink are not refused by MSW.
- **Test: POST and script**: starts the sink on port `0` (an OS-assigned port). It reads the port and address from `sink.address()` and asserts:
  - the address is `127.0.0.1`;
  - `POST /collect` returns `204`;
  - `GET /script.js` returns `200` with an empty body.
- **Test: CORS**: asserts that a POST gets `access-control-allow-origin: *`. An `OPTIONS` preflight must return `204` with the same allow-origin header. It must also return `access-control-allow-headers` echoing the request's `access-control-request-headers` (`content-type,x-faro-session-id`).
- **Test: port in use**: starts one sink, then calls `startAnalyticsSink` on the same port. The second call must reject with an error matching `/EADDRINUSE/`.

## Relationships
- **`scripts/lighthouse/analytics-sink.ts`**: the unit under test. Only `startAnalyticsSink` is imported. It returns a server-like object with `address()` and `close()`.
- **`tests/support/unit/msw-server.ts`**: supplies the shared MSW `server`. The spec adds a per-test passthrough handler to it, because otherwise the shared server would refuse the loopback calls.

## Notes
- Each test closes the sink in a `finally` block so ports are not leaked when an assertion fails.
- Tests use port `0` to avoid collisions. The port-conflict test reuses the first sink's assigned port.
