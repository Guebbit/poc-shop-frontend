---
source: src/modules/observability/views/RealtimePlayground.vue
source_sha256: 8ddbc2cae1a74f944a4a8b662afe1446e76c931fe00e4295ba694830b89b1dde
context_sha256: c9f979ce349cd02562f73a4c596d6a546036cdaa4d33bf3adab5f1591650406b
generated_at: 2026-12-14T11:50:09.562182+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/views/RealtimePlayground.vue

## Purpose
Route view (component name `RealtimePlaygroundPage`) that shows the live SSE observability stream. It displays the connection status, KPI tiles for the latest event, and a scrollable feed of received events. Each feed entry can show either a metric grid or its raw JSON.

## Key elements
- **Named `<script>` block**: exports `{ name: 'RealtimePlaygroundPage' }`. It is needed because `<script setup>` cannot declare a component name. The name is used by devtools and `<KeepAlive>`.
- **`useRealtimeObservability()`**: supplies `status`, `entries`, `connect` and `disconnect`. The view aliases them as `observabilityStatus`, `observabilityEntries`, `connectObservability` and `disconnectObservability`.
- **`onUnmounted(disconnectObservability)`**: closes the SSE connection when the user leaves the page.
- **`showRawEvents`**: a `ref(false)` bound to a `v-switch`. When on, each entry renders `JSON.stringify(entry.payload, null, 2)` in a `<pre>` instead of the metric grid.
- **`KIND_META`**: maps each `RealtimeMetricsEntry['kind']` (`snapshot`, `update`, `heartbeat`) to a lucide icon (`Camera`, `RefreshCw`, `HeartPulse`), a chip color and a `bg-*` stripe class. The stripe is a separate absolutely positioned `<span>` because Vuetify's card border can't colour a single edge.
- **`latestEntry`**: computed as the last item of `entries` (`.at(-1)`). It drives the KPI tiles and the feed summary line.
- **`feedEntries`**: computed as `entries.toReversed()`, so the newest event is first.
- **Template**:
  - A status chip with `role="status"` and an aria-label.
  - Connect and disconnect buttons.
  - The raw-events switch.
  - Four `CardMaterialStat` tiles: uptime, heap used/total, requests with an error-count subtitle, and SSE clients. They render only when `latestEntry` exists.
  - A one-line `role="status"` `aria-live="polite"` summary that shows either the entry count, latest kind and time or an empty-state message.
  - A focusable `role="log"` scroll box (`max-h-80`) holding one `v-card` per entry. Each card has a kind chip, a timestamp and a metric grid or raw JSON.
- **`data-test` hooks**: `realtime-status`, `realtime-connect`, `realtime-disconnect`, `realtime-raw-events`, `realtime-requests` and `realtime-feed-summary`.

## Relationships
- **`use-realtime-observability.ts`**: the composable that owns the SSE connection and the reactive `status` and `entries`. This view only reads that state and calls `connect` and `disconnect`.
- **`types.ts`**: the view imports the `RealtimeMetricsEntry` type from it and uses it to key `KIND_META`. Each entry's `kind` and `payload` follow this type.

## Notes
- All user-facing text goes through `t('realtime-playground-page.*')` keys. The status value and entry `kind` are rendered as raw strings.
- The accessibility design is deliberate. Only the summary line is a live region, so a screen reader doesn't re-read every card on each event. The feed is a focusable `role="log"` so keyboard users can scroll it.
- Pluralized messages (`stat-errors`, `feed-summary`) pass the count as the third argument to `t`.
