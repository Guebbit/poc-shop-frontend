---
source: tests/unit/infrastructure/observability/config.spec.ts
source_sha256: 2d2d363284d1dad44e9d6aa8705f52d4311c47c068b4bbd697614dc5696feb2c
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:48:47.325379+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/observability/config.spec.ts

## Purpose
Vitest unit tests for `src/infrastructure/observability/config.ts`: the two env readers (`readFaroConfig`, `readUmamiConfig`), the consent flag reader (`readUmamiRequireConsent`), and the `originToRegExp` escaper. The readers are pure, so each test controls the environment by stubbing `VITE_*` variables. The `ignoreUrls` assertions are the most important, because a telemetry transport that instruments itself produces traces about nothing.

## Key elements
- **`TELEMETRY_VARIABLES`** – the list of `VITE_FARO_*`, `VITE_API_URL` and `VITE_UMAMI_*` variables. `beforeEach` blanks each one with `vi.stubEnv(variable, '')`, so tests don't inherit each other's environment or the checkout's real `.env`.
- **`afterEach`** – deletes `globalThis.__APP_CONFIG` (the runtime config override).
- **`originToRegExp` tests**
  - The pattern is anchored at the start of the URL.
  - Regex metacharacters in the origin are escaped. A `it.each` covers `+ * ? ( ) [ ] { } ^ $ |` as literals.
  - A comment notes that CodeQL may flag the hostname literal (`js/incomplete-hostname-regexp`) as a false positive.
- **`readUmamiConfig` tests**
  - Returns `undefined` when the website id is missing or blank.
  - Returns `undefined` when only one of website id and `src` is set.
  - Trims both values.
  - A runtime `__APP_CONFIG.UMAMI_WEBSITE_ID` wins over the build-time value.
- **`readUmamiRequireConsent` tests**
  - Defaults to `true`.
  - Is `false` only for the exact string `"false"`; `"0"` gives `true`.
  - A runtime `UMAMI_REQUIRE_CONSENT` wins over the build-time value.
- **`readFaroConfig` tests**
  - Returns `undefined` without a collector URL (blank counts as unset).
  - Defaults: `appName` is `'frontend'`, `appVersion` is `__APP_VERSION__`, `environment` is `import.meta.env.MODE`, `propagateTo` is `[]`, and `ignoreUrls` is the collector URL.
  - Explicit values override the defaults. `VITE_API_URL` becomes `propagateTo: [originToRegExp(...)]`.
  - Runtime `FARO_URL` and `FARO_APP_NAME` win over their `VITE_*` counterparts.
  - The collector URL is ignored as an exact string.
  - When Umami is configured, its whole origin is ignored as a `RegExp`, matched against `/api/send`, not just the script URL.
  - Nothing is excluded for Umami when analytics is off.
  - A malformed Umami `src` such as `'not-a-url'` does not break the config.

## Relationships
Imports `originToRegExp`, `readFaroConfig`, `readUmamiConfig` and `readUmamiRequireConsent` from `@/infrastructure/observability/config`, which it exercises directly. It also relies on the build-time global `__APP_VERSION__` and the runtime `globalThis.__APP_CONFIG` object. It has no other dependency-graph neighbors.

## Notes
- Env stubbing relies on `vi.stubEnv`. Variables are blanked rather than removed, so "unset" in these tests means an empty or whitespace string.
- The collector URL is matched by Faro by exact equality, which is why it appears as a string in `ignoreUrls`. Umami's origin is a `RegExp`, because its beacon goes to `/api/send`, not to the script URL.
- The Umami origin is matched rather than parsed with `new URL()`, since `new URL()` throws on a malformed value.
