---
source: src/infrastructure/runtime-config.ts
source_sha256: c7994e5ce22f4728c3c236c4135b5bae836e69750160b0e4bcfb896c0b5617dd
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:01:21.069677+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/runtime-config.ts

## Purpose
Single reader for deployment values a container can override after the image is built. A generated `config.js` sets `window.__APP_CONFIG` before the bundle loads. In dev, unit tests and `vite preview` there is no `config.js`, so each read falls back to its own `import.meta.env.VITE_*` default. There is no central config object.

## Key elements
- `RuntimeConfig` (interface): whitelist of overridable keys, all optional strings. They cover the API (`API_URL`, `API_SSE`), app identity and locale (`APP_NAME`, `APP_LOGO`, `LOCALE_APP`, `APP_DEFAULT_LOCALE`, `APP_FALLBACK_LOCALE`), logging (`APP_LOG_LEVEL`, `APP_LOG_SCOPES`), `APP_EMPTY_VALUE`, `AXIOS_TIMEOUT`, `MAX_UPLOAD_BYTES`, Faro (`FARO_*`), Umami (`UMAMI_*`) and `TOURS_ENABLED`. None are secrets.
- `runtimeValue(name)`: reads `__APP_CONFIG[name]` from `globalThis`, trims it, and returns `undefined` when unset or blank, never `''`.
- `readApiUrl()`: returns the trimmed runtime `API_URL`, else `VITE_API_URL`, else `''`. An empty string means the API is served from the page's own origin. It is shared by the HTTP client and trace propagation.
- `readToursEnabled()`: returns `false` only when the runtime or build-time `TOURS_ENABLED` (`VITE_TOURS_ENABLED`) is the string `'false'`, and otherwise returns a truthy default (tours on). It gates the first-login tour and the "Show me around" entry. e2e runs inject `false`.

## Relationships
No graph neighbors. The file imports nothing and has no dependency-graph connections to other files.

## Notes
- Call sites chain `runtimeValue(...) || import.meta.env.VITE_X`. The `||` is deliberate: a blank `VITE_*` line in `.env` is `''` and must count as unset, which `??` would not do.
- Only keys in `RuntimeConfig` can be read through `runtimeValue`. A new overridable value needs an entry there.
- Values are strings, so numeric settings such as `AXIOS_TIMEOUT` and `MAX_UPLOAD_BYTES` are parsed by their consumers, not here.
