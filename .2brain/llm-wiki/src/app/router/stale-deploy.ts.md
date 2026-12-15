---
source: src/app/router/stale-deploy.ts
generated_at: 2026-12-14T09:53:40.291559+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/router/stale-deploy.ts

## Purpose
Recovers from a stale deployed build: an open tab whose asset manifest was replaced by a newer deploy, so its next lazily-imported route chunk 404s. Vite reports this as a `vite:preloadError` event. The fix is to reload the page, but only once per load, so a build that is genuinely broken still reaches the error page instead of reloading forever.

## Key elements
- `PreloadErrorSource` (interface): the minimal `addEventListener('vite:preloadError', listener)` shape needed from the target. It is deliberately narrower than `globalThis`'s DOM overloads, so test stubs are easy to write.
- `registerStaleDeployRecovery(target)`: adds a `vite:preloadError` listener that calls `event.preventDefault()` (suppressing Vite's default rethrow as an unhandled rejection) and sets a module-level `sawPreloadError` flag. In production `target` is `globalThis`.
- `recoverFromStaleDeploy(fullPath, navigate, storage)`: meant to be called from the router's error handler. It reads and clears `sawPreloadError`. If the error was a preload error and the `sessionStorage` mark is not yet set, it sets the mark, calls `navigate(fullPath)`, and returns `true`. Otherwise it returns `false`. `navigate` is `location.assign` and `storage` is `sessionStorage` in production, with stubs or spies in tests.
- `clearStaleDeployMark(storage)`: removes the `sessionStorage` mark. It is called once a route has really loaded, which re-arms the one-shot retry.

## Relationships
None identified in the dependency graph; the file has no listed neighbors.

## Notes
- The retry mark lives in `sessionStorage` rather than a module variable because it must survive the full page load that the reload causes.
- The `sawPreloadError` flag is module-level because the browser event and the router error fire at different times with no shared caller to pass it through.
- `recoverFromStaleDeploy` clears the flag on every call, so a later non-preload router error is never treated as a stale-deploy failure.
- Clearing the mark after a successful route load means "already retried" applies per load, not per tab. A tab left open across two deploys can recover from both.
- The reload targets `fullPath`, the failed navigation's own target, not the tab's current location.
- The `sessionStorage` key comes from `BROWSER_STORAGE_NAME.staleDeployReloaded`, imported from `@/infrastructure/browser-storage.ts`.
- Per its doc comments, the return value tells `router.onError` to skip the generic error-page redirect when a reload was performed.
