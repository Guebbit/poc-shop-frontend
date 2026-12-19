---
source: src/infrastructure/create-sse-client.ts
source_sha256: 2128c515644d2e40f94620c34500382b77929cc83c419f3fa71466ca92080aab
context_sha256: 98f99339f61568d2f14e89ac465fb420900464ad1bd92445cf6c6850d343e706
generated_at: 2026-12-19T11:01:21.456451+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/create-sse-client.ts

## Purpose
A thin wrapper around the browser's `EventSource`. It opens one SSE connection, registers a listener for each typed event name, and JSON-parses every frame. It drops frames that fail to parse. When contract validation is on, it also drops frames that don't match the AsyncAPI payload schema declared for their event. It is the SSE counterpart of `orvalMutator`'s response validation and is gated by the same `VITE_VALIDATE_RESPONSES`. It also reopens the connection when the browser closes it for good.

## Key elements
- `createSseClient(url, eventNames, callbacks)` is the main export. It opens the source with `withCredentials: true` so the auth cookie is sent, and returns an `SseClient`.
- `SseClient` is the returned handle. Its `close()` sets a `closed` flag, clears any pending reopen timer, and closes the current `EventSource`.
- `SseClientCallbacks<TEventName>` defines the optional handlers `onOpen`, `onError` and `onEvent`. `onEvent` is generic, so `payload` is typed as `SseEventPayload<TName>` for the event name it receives.
- `payloadSchemaFor` builds a Zod schema lazily with `zod.fromJSONSchema`, from the generated `SSE_EVENT_PAYLOAD_SCHEMAS` (imported from `@types`). It caches the schema per event name, so builds with validation off never pay for the conversion.
- `passesContract` decides whether a parsed frame is forwarded.
  - With validation off, it always returns `true`.
  - On a mismatch it logs an error and returns `isReportOnly()`.
- `REOPEN_DELAYS_MS` holds the reopen delays: 1s, 2s, 4s, 8s, 16s, then 30s, which is the cap.
- Internal `open` and `scheduleReopen` create a source and schedule a replacement after a delay.

## Relationships
- `docs/understand/realtime.md` is the documentation page for the realtime/SSE behavior this client implements.

## Notes
- **Reopen behavior:** The browser retries dropped connections itself. It does not retry a refused one (for example a 401, 429 or 503 on reconnect). In that case `readyState` becomes `CLOSED` (2), and the client opens a new source after a growing delay. The failure counter resets on the next `open` event.
- **Dev vs production:** In dev, unit and e2e builds, a contract-mismatched frame is dropped. In production (`isReportOnly()`), it is logged but still forwarded, so additive backend drift doesn't silence the stream. The e2e build opts out of report-only mode with `VITE_CONTRACT_THROW`.
- **Parse failures:** `parseJsonSafe` returns `undefined` on failure, so only `undefined` is treated as a malformed frame. `null`, `0`, `false` and `""` are valid payloads.
- **Closing:** After `close()`, the error handler no longer schedules reopens.
- **Schemas:** They come from `asyncapi.yaml` via `npm run gen:asyncapi`.
