---
source: scripts/lighthouse/analytics-sink.ts
source_sha256: edd74d60f91f73fa55d09070b43e6c51119e570363c39d94983dd43ee1206849
context_sha256: 21bd8a463b94144daee5f7612b9c8543db4053359ab376d461126da06437c2f9
generated_at: 2026-12-14T09:42:53.353169+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/analytics-sink.ts

## Purpose
A local HTTP server that stands in for Faro's collector and Umami's script host during a Lighthouse audit. With the audit build's `VITE_FARO_URL` and `VITE_UMAMI_SRC` pointed at it, the consent banner shows and Faro boots as on a first visit, while no data leaves the machine. Reasoning is documented in `docs/understand/tours.md`.

## Key elements
- `sinkCollectUrl(port)`: returns `http://127.0.0.1:<port>/collect`, for the audit build's `VITE_FARO_URL`.
- `sinkScriptUrl(port)`: returns `http://127.0.0.1:<port>/script.js`, for the audit build's `VITE_UMAMI_SRC`.
- `startAnalyticsSink(port = analyticsSinkPort())`: starts the server and returns a `Promise<Server>`. The promise rejects with the listen error, e.g. `EADDRINUSE` when the port is taken.

## Behavior
- Every response carries CORS headers: `access-control-allow-origin: *` and `access-control-allow-methods: POST, GET, OPTIONS`.
- If the request has `access-control-request-headers`, the sink echoes it back as `access-control-allow-headers`. This lets the browser preflight pass, since Faro posts JSON cross-origin.
- `GET /script.js` returns `200` with `content-type: text/javascript` and an empty body.
- Any other request has its body drained and is answered `204` with no content. That includes POSTs and preflight `OPTIONS`.

## Relationships
- `scripts/e2e/ports.ts`: supplies `analyticsSinkPort()`, the default port for `startAnalyticsSink`.
- `scripts/lighthouse/run.ts` and `scripts/lighthouse/audit-environment.ts`: neighbors in the graph that are expected to use the sink or its URL helpers. This file does not show how they do so.
- `tests/unit/scripts/lighthouse/analytics-sink.spec.ts`: unit tests for this module.

## Notes
- The server listens on `127.0.0.1` only, so it is never reachable from another machine.
- Responses never depend on the request path, apart from the `GET /script.js` special case. Any path or method gets `204`, so `/collect` is a convention of the URL helper rather than something the server enforces.
