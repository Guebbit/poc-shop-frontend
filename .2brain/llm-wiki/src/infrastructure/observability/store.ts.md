---
source: src/infrastructure/observability/store.ts
source_sha256: 13ab61f9a02f641232b1764af49134a154fb0558cf4db9016ed61385f6486736
context_sha256: 90366c071d0ff6dee36b828b3f3da216f4dca25e93682a5ab22d68c9c7dc0010
generated_at: 2026-12-14T10:01:01.754779+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/observability/store.ts

## Purpose
A Pinia store (`useObservabilityStore`) that puts two independent, lazily initialised telemetry SDKs behind one API: Grafana Faro (errors, tracing, web vitals) and Umami (product analytics). The browser only talks to Grafana Alloy's Faro receiver. Both SDKs are consent-gated. Faro is not loaded until consent is granted, and Umami loads only after consent, or when the build sets `VITE_UMAMI_REQUIRE_CONSENT=false` and the visitor was never asked. A single store avoids init-order problems and can be called from components and from non-setup contexts such as stores and the router, provided the call is inside a function.

## Key elements
- `useObservabilityStore`: the Pinia setup store. Visible state:
  - `faroReady` and `umamiReady` refs.
  - A non-reactive `pending` queue of Umami events requested before the tracker script ran, plus a `queueClosed` flag. The queue closes once the script loads or fails.
  - Module-style handles `faro`, `faroInitPromise` (so concurrent inits share one boot) and `faroConsent` (so a consent change during loading is applied once Faro exists; a withdrawal pauses the transport).
  - The Faro section begins at the end of the shown content.
- `UmamiEventData`: type for custom event properties, a flat record of string or number values.
- `declare global var umami`: the tracker object set by Umami's script. It is absent before the script runs and when blocked.
- `stripSensitiveUrlParts(url)`: returns origin plus pathname only, dropping query and fragment. If `URL` can't parse the input, it falls back to splitting on `#` or `?`.
- `stripTokensFromTelemetry(item)`: the Faro `beforeSend` hook. It redacts URLs in place and never drops an item. It covers:
  - `meta.page.url`.
  - Span attributes `url.full` and `http.url`.
  - Event attributes `fromUrl` and `toUrl`.
  - `name` on `faro.performance*` events.
  - `blockedURI`, `documentURI`, `referrer` and `sourceFile` on `securitypolicyviolation` events.
- `asApiRejectEnvelope` and `describeApiRejectError`: narrow a thrown value to the RFC 9457-style rejection shape that `src/infrastructure/http/interceptors.ts` rejects failed requests with (`status` number plus `errors` array). They produce a name such as `HTTP 401 UNAUTHORIZED GET /account`, so Faro groups these errors instead of showing `[object Object]`. The envelope may also carry `requestId`, `traceparent`, `method` and `path`. These are used with `captureException`, whose body is not in the shown portion.
- `setUmamiOptOut(disabled)`: writes or clears Umami's own `localStorage` opt-out key (`BROWSER_STORAGE_NAME.umamiDisabled`) via `writeJson`.
- Entry points named in the module doc: `setFaroConsent`, `setUmamiConsent`, `trackUmamiEvent` and `captureException`.

## Relationships
- `src/infrastructure/utils/logger.ts`: imported as `logger`.
- Also imports `@grafana/faro-web-sdk` (types) and `lodash-es` (`mapValues`), plus configuration readers, storage-name constants and a safe-storage helper from other modules.
- `docs/understand/architecture.md` and `scripts/lighthouse/evaluate.ts` are graph neighbors. Nothing in the shown content shows how they interact with this file.

## Notes
- Neither SDK is told who the visitor is. Faro's `setUser` and Umami's `identify` are never called, for data minimisation.
- Faro has no session id and does not load before consent. The doc cites ePrivacy Art. 5(3) and the WP29/EDPB guidance as the reason. Withdrawing consent pauses the transport, and a later grant unpauses it.
- Umami writes pageviews itself, including SPA route changes. Custom events come only from the browser via `trackBrowsing` and `trackUmamiEvent`, after consent. Business facts are reported by the backend.
- URL redaction matters because one-time email tokens travel as a `#token=` fragment, and staff `?email=` filters can contain customer addresses.
- `securitypolicyviolation` fields are split on `#`/`?` rather than parsed with `URL`, because values like `inline` or `eval` are keywords, not addresses.
- A blocked-storage visitor who never consented never loads Umami, so a swallowed `writeJson` failure in `setUmamiOptOut` is harmless.
