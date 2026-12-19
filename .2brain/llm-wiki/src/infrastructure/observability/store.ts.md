---
source: src/infrastructure/observability/store.ts
source_sha256: 13ab61f9a02f641232b1764af49134a154fb0558cf4db9016ed61385f6486736
context_sha256: db7a32aaf1f6be7c4256e403080ed2dd6e74841295608cadecd7e337777ee129
generated_at: 2026-12-19T11:04:12.941466+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/observability/store.ts

## Purpose
A Pinia store that puts two lazily initialized, independent telemetry SDKs behind one API. Grafana Faro handles errors, tracing and web-vitals. Umami handles product analytics. The browser only talks to Grafana Alloy's Faro receiver, and Alloy fans out to Loki, Tempo and Prometheus. Using one store instead of two module-level singletons avoids init-order problems, and the store can be called from components and from non-setup code such as stores and the router. The file is consent-driven: nothing is loaded or reported before the visitor consents. Neither SDK is ever told who the visitor is.

## Key elements
- `useObservabilityStore`: the Pinia store (`'observability'`). The visible part declares:
  - `faroReady` and `umamiReady` refs.
  - A non-reactive `pending` queue of Umami events requested before the tracker script has run, plus a `queueClosed` flag.
  - Module-scoped Faro handles: `faro`, `faroInitPromise` (so concurrent inits share one boot) and `faroConsent`. `faroConsent` remembers consent changes made while Faro is still loading.
  - The consent and tracking actions described in the module doc (`setFaroConsent`, `setUmamiConsent`, `captureException`, `trackUmamiEvent`) are beyond the visible portion of the file.
- `UmamiEventData`: type for custom event properties, flat records of string or number values.
- `stripSensitiveUrlParts(url)`: returns origin plus pathname, dropping the query and fragment. If `new URL` can't parse the input, it falls back to splitting on `#` or `?`.
- `stripTokensFromTelemetry(item)`: the Faro `beforeSend` hook. It redacts URLs in place and never drops an item. It covers:
  - `meta.page.url`.
  - OTLP span attributes `url.full` and `http.url`.
  - Event attributes: `fromUrl` and `toUrl`, `name` on `faro.performance*` events, and `blockedURI`, `documentURI`, `referrer` and `sourceFile` on `securitypolicyviolation` events.
- Private helpers:
  - `spanAttributes` and `stripSpanUrlAttribute`.
  - `stripEventUrls`.
  - `asApiRejectEnvelope`, which narrows a thrown value to the RFC 9457 problem-details shape that the HTTP layer's `onResponseReject` rejects failed requests with.
  - `describeApiRejectError`, which builds names like `HTTP 401 UNAUTHORIZED GET /account` so Faro groups the errors.
  - `setUmamiOptOut`, which writes the Umami opt-out `localStorage` key via `writeJson`.
- A global `umami` declaration for the tracker that Umami's script sets.

## Relationships
- Imports types from `@grafana/faro-web-sdk`, and uses Pinia, Vue and lodash-es.
- `scripts/lighthouse/evaluate.ts` is a graph neighbor. No interaction with it is visible in the shown portion of this file.

## Notes
- Faro isn't even loaded until `setFaroConsent(true)`. Withdrawing consent pauses its transport, and a later grant unpauses it.
- Umami loads after consent. If the build sets `VITE_UMAMI_REQUIRE_CONSENT=false`, it also loads for a visitor who was never asked. An explicit "no" always silences it.
- Umami records pageviews itself, including SPA route changes. The app sends custom events only from the browser, after consent. Business facts are reported by the backend.
- Faro's `setUser` and Umami's `identify` are deliberately never called, for data minimisation.
- The URL stripping exists mainly to keep one-time email tokens (passed as a `#token=` fragment) and customer-identifying query strings, such as a staff `?email=` filter, out of telemetry.
- For `securitypolicyviolation` events, the URL fields are split on `#` or `?` instead of parsed with `new URL`, because values such as `inline`, `eval` or an empty referrer aren't addresses.
- Blocked browser storage is tolerated. `writeJson` swallows the refusal, and a visitor who never consented never loads the script.
