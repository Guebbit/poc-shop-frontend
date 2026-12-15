---
source: src/infrastructure/create-sse-client.ts
source_sha256: 2128c515644d2e40f94620c34500382b77929cc83c419f3fa71466ca92080aab
context_sha256: 969e29d856149c9cb853ef4d7dbb331460b0bb98efee6b6debf94f5326ece116
generated_at: 2026-12-14T09:56:46.812308+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/create-sse-client.ts

## Purpose
A thin wrapper around the browser's `EventSource`. It opens one SSE connection, registers a listener per typed event name, JSON-parses each frame, and drops frames that fail to parse. With contract validation on, it also drops frames that don't match the AsyncAPI payload schema declared for their event. It also reopens the source with a growing delay when the browser closes it for good, for example after a 401, 429 or 503 on reconnect. The stream then comes back without a page reload.

## Key elements
- `createSseClient(url, eventNames, callbacks?)` is the only function exported. It opens the connection, wires the listeners, and returns an `SseClient`. The source is opened with `withCredentials: true` so the session cookie is sent.
- `SseClientCallbacks<TEventName>` defines the optional handlers:
  - `onOpen` is called when the connection opens.
  - `onError` receives the raw error `Event`.
  - `onEvent(eventName, payload)` receives a payload typed by `SseEventPayload<TName>`.
- `SseClient` is the returned handle. Its `close()` sets a `closed` flag, clears any pending reopen timer, and closes the current `EventSource`.
- `passesContract` (internal) decides whether a parsed frame is forwarded:
  - With validation off, it always passes.
  - With validation on, it checks the payload against a Zod schema and logs a mismatch via `logger.error`.
  - When it fails the contract, it returns `isReportOnly()`.
- `payloadSchemaFor` (internal) builds a Zod schema from `SSE_EVENT_PAYLOAD_SCHEMAS[eventName]` with `zod.fromJSONSchema`. It caches the result per event name, so the conversion happens lazily and only once.
- `REOPEN_DELAYS_MS` is the reopen backoff: 1s, 2s, 4s, 8s, 16s, then 30s, which stays at the last value.

## Relationships
- Its listed graph neighbors are `docs/understand/realtime.md` and `docs/reference/src-app.md`. Both are documentation pages, and this file's content shows no code-level interaction with them.
- The file itself depends on `@types` (for `SSE_EVENT_PAYLOAD_SCHEMAS`, `SseEventName` and `SseEventPayload`), the HTTP validation helpers, `logger` and `parseJsonSafe`. It is the SSE counterpart of `orvalMutator`'s REST response validation and sits behind the same `VITE_VALIDATE_RESPONSES` flag.

## Notes
- `parseJsonSafe` signals failure with `undefined`. Only `undefined` is dropped, so `null`, `0`, `false` and `""` are valid payloads.
- A contract mismatch is handled differently by environment:
  - In dev, unit and e2e, the frame is dropped.
  - In production (`isReportOnly()`), it is only logged and still forwarded. This is so additive backend drift doesn't silence the stream.
  - The e2e build opts out of report-only mode with `VITE_CONTRACT_THROW`.
- A reopen is scheduled only when the source's `readyState` is `CLOSED` (2) after an error and the client has not been closed. A source that is still `CONNECTING` is left to the browser's own retry.
- The failure counter resets to 0 on each `open` event. Reopened sources get the same listeners and callbacks as the first one.
