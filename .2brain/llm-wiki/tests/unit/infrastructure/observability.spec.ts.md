---
source: tests/unit/infrastructure/observability.spec.ts
source_sha256: 96b682dd6a8489e4994c0b68b4d0990687027b1bd490fb8a19ad2a9e8ad75b30
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:48:31.707449+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/observability.spec.ts

## Purpose
Vitest unit tests for the observability store (`useObservabilityStore` in `src/infrastructure/observability/store.ts`). The file was written because the telemetry surface was the largest untested area (the store had 123 no-coverage mutants, per the file's header comment). It covers the Umami analytics half and the unified API. It deliberately does not cover `initFaro`, which dynamically imports the Faro SDKs and would need a real browser environment or mocks that only assert their own shape.

## Key elements
- `tag()` — helper that finds the injected `script[data-website-id="site-1"]`, used to dispatch `load` and `error` events.
- `readyStore()` — helper that stubs `VITE_UMAMI_WEBSITE_ID` and `VITE_UMAMI_SRC`, creates the store, calls `initUmami()`, and returns the store.
- Top-level `beforeEach` — installs a fresh Pinia, clears mocks, and empties `document.head`.
- `describe('setUmamiConsent')` — checks:
  - No website id means no effect and nothing written to `localStorage`.
  - Consent `false`, or `undefined` while consent is required, withholds the tracker and sets `umami.disabled` to `'1'`.
  - Consent `true` loads the tracker and clears `umami.disabled`.
  - `VITE_UMAMI_REQUIRE_CONSENT=false` loads for a visitor who was never asked, but an explicit `false` still silences.
  - The injected script sets `data-exclude-hash` and `data-exclude-search` to `true`, so a one-time `#token=` in a mailed link is not recorded.
  - Blocked storage (`setItem` throwing) does not make it throw.
- `describe('initUmami')` — checks:
  - It stays off and injects nothing without a website id.
  - A whitespace-only id counts as unset.
  - The injected script has the configured `src` and `defer`, and `umamiReady` becomes `true`.
  - Repeated calls inject only one script.
- `describe('trackUmamiEvent')` — uses a stand-in `globalThis.umami = { track }`. It checks:
  - Events are held until the script's `load` event, then sent once with their data.
  - Events go straight through once the tracker is present.
  - A script `error` or a consent "no" drops held events.
  - Nothing is queued before the tracker is injected or when there is no website id.
  - A rejected `track` promise is swallowed.
- A final `describe` block starts error reporting with Faro off. Its content is cut off in the provided source.

## Relationships
No graph neighbors. It imports only `vitest`, `pinia` and the store under test, and exercises the store through the DOM and `localStorage`.

## Notes
- Env vars are set with `vi.stubEnv`. The `beforeEach` calls `vi.clearAllMocks()`, which does not reset stubbed envs, so each test sets the values it needs.
- `readyStore()` stubs `VITE_UMAMI_SRC` twice, which is redundant.
- The rejected-send test uses a plain function instead of `vi.fn`, because a spy marks the rejected promise as handled. It then waits one macrotask so a missing `.catch` would surface as an unhandled rejection and fail the run.
- The blocked-storage test calls `vi.restoreAllMocks()` at the end of the test body, so a failing assertion would skip the restore.
