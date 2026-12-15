---
source: src/infrastructure/observability/config.ts
source_sha256: 7264ee1ee70d846da4ec72e81fcdcd3d06e9c5af5f3f0b496705866e576273cd
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:00:41.813238+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/observability/config.ts

## Purpose
Pure env-var readers for the two telemetry back-ends, Grafana Faro and Umami analytics. Each reader returns `undefined` when its required variable is unset. This is the single opt-in switch that the consumer checks. With neither back-end configured, the build ships the code but calls nothing.

## Key elements
- `FaroConfig` is the shape passed to `initializeFaro()`. Its fields are `url`, `appName`, `appVersion`, `environment`, `propagateTo` (`RegExp[]`) and `ignoreUrls` (`(string | RegExp)[]`).
- `UmamiConfig` has the tracker script `src` and the `websiteId`.
- `originToRegExp(origin)` escapes regex metacharacters and returns a RegExp anchored at the start of the URL (`^<origin>`).
- `readUmamiConfig()` returns `{ src, websiteId }`. It returns `undefined` if either `UMAMI_WEBSITE_ID` or `UMAMI_SRC` is missing or blank.
- `readUmamiRequireConsent()` returns `false` only when the value is exactly `false`, compared case-insensitively. Anything else, including unset, returns `true`.
- `readFaroConfig()` returns `undefined` when `FARO_URL` is unset or blank. Otherwise it builds the full config:
  - `appName` defaults to `'frontend'`.
  - `appVersion` defaults to `__APP_VERSION__`.
  - `environment` defaults to `import.meta.env.MODE`.
  - `propagateTo` is built from the API URL.
  - `ignoreUrls` is the collector URL plus the Umami origin pattern.
- `umamiOriginPattern()` and `propagationTargets()` are private helpers. The first returns `[]` or one origin pattern for Umami. The second returns `[]` or one origin pattern for the API.

## Relationships
This file has no neighbors in the dependency graph. In the code it calls `runtimeValue` and `readApiUrl` from `@/infrastructure/runtime-config`.
- `runtimeValue(...)` is tried first for every setting. The build-time Vite env value is the fallback.
- `readApiUrl()` supplies the API URL for `propagateTo`, reusing the HTTP client's API URL.

## Notes
- Runtime values take precedence over `VITE_*` build-time values. The optional Faro fields use `||`, so an empty runtime string also falls through to the build-time value or default.
- `ignoreUrls` keeps Faro from tracing its own collector POST and Umami's `/api/send` beacon. A string entry matches by exact equality, never by prefix, so the collector URL is exact and the Umami origin needs a RegExp.
- `umamiOriginPattern()` extracts the origin with a regex instead of `new URL()`. A half-filled `VITE_UMAMI_SRC` therefore cannot throw and take Faro down.
- An empty API URL means the API is same-origin. `propagateTo` is then `[]`, because OpenTelemetry already propagates `traceparent` to the page's own origin.
- Umami consent is required by default. It mirrors the backend's `NODE_ANALYTICS_REQUIRE_CONSENT`.
