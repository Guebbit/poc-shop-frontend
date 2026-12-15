---
source: src/infrastructure/config.ts
source_sha256: dcdce1df73e416271aeafc42b1459aba8ba053908b612fb28a9ff99a14567dd1
context_sha256: 2432c1cab85807e82accd10ae11676fa13e38353152032c575375c1b001dd3e6
generated_at: 2026-12-14T09:56:30.939932+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/config.ts

## Purpose
Loads the backend's public (pre-login) configuration from `GET /config` once per tab and holds it in a module-level Vue ref. The config covers session handling (`session`), OAuth providers (`oauthProviders`), the human challenge (`antibot`), the site operator (`operator`) and the Terms in force (`termsVersion`). Several readers share one request: the account credential store (`loadSessionMode`), the OAuth buttons, the human check and the cookie table. The removable shop's `GET /shop` call is deliberately kept out of this file.

## Key elements
- `publicConfig`: read-only view of the loaded `Config`. It is `undefined` until `loadConfig` has resolved.
- `loadConfig()`: calls `getConfig()` on first use and caches the in-flight or settled promise in a module-level `loading` variable. Concurrent and repeated callers therefore share one request. It resolves with the `Config`, or with `undefined` on failure, and never rejects.
- `resetConfig()`: clears both the stored value and the cached promise so the next `loadConfig` asks again. It exists for tests, which share module state across cases.

## Relationships
- Imports `logger` from `src/infrastructure/utils/logger.ts` and uses it to log a failed load as an error, prefixed `[Config]`.
- Calls `getConfig` from `@api` and uses the `Config` type from `@types`.

## Notes
- A failed load is logged and leaves the config empty. `loading` is reset on failure, so the next `loadConfig()` call retries. The endpoint is public, so a failure is treated as a network problem rather than a refusal.
- A successful load is cached for the life of the module, so later calls do not refetch. Only `resetConfig()` clears it.
- Callers must handle an `undefined` result from `loadConfig()` and from `publicConfig`.
