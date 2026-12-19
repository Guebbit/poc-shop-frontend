---
source: src/app/router/stale-deploy.ts
source_sha256: 15bef9c3e160f7502a9ba6b0e3f65e62dc78bd023717861663b4a59526bcd478
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:00:20.938806+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/router/stale-deploy.ts

## Purpose
Recovers from a stale deployed build. If a tab is still open after a newer deploy replaced its asset manifest, its next lazily-imported route chunk 404s, and Vite reports that as a `vite:preloadError` event. The fix is to reload the page once. The reload happens only once per session, so a build that is actually broken still reaches the error page and doesn't reload forever.

## Key elements
- **`PreloadErrorSource`** (interface): the minimal shape the registration needs from its target, an `addEventListener('vite:preloadError', listener)` method. It is narrower than `globalThis`'s own overloaded `addEventListener`, which makes test stubs easy to write.
- **`registerStaleDeployRecovery(target)`**: adds a `vite:preloadError` listener. The listener calls `event.preventDefault()`, which suppresses Vite's default rethrow as an unhandled rejection. It then sets the module-level `sawPreloadError` flag. `target` is `globalThis` in production and a stub in tests.
- **`recoverFromStaleDeploy(fullPath, navigate, storage)`**: reads and clears `sawPreloadError`. It returns `false` if the last error wasn't a preload error or if the session already retried. Otherwise it sets the session mark to `'1'`, calls `navigate(fullPath)` and returns `true`. `navigate` is `location.assign` in production. `storage` is `sessionStorage`, limited to `getItem` and `setItem`.
- **`clearStaleDeployMark(storage)`**: removes the session mark so the one-shot retry is re-armed. It is meant to be called once a route has actually loaded.
- **`RELOADED_ONCE_KEY`** (private): the `sessionStorage` key, taken from `BROWSER_STORAGE_NAME.staleDeployReloaded`, imported from the browser-storage module.
- **`sawPreloadError`** (private module-level flag): links the browser event to the later router error.

## Relationships
- This file has no graph neighbors.
- Its only import is `BROWSER_STORAGE_NAME`, which supplies the storage key name.
- The comments say `recoverFromStaleDeploy` is called from the router's error handler, and that a `true` return makes that handler skip the generic error-page redirect. They also say `clearStaleDeployMark` is called once a route has loaded. Those call sites are not in this file.

## Notes
- The mark is kept in `sessionStorage`, not a module variable, because the page reload resets module state while `sessionStorage` survives it.
- `sawPreloadError` is module-level because the event and the router error come from different triggers with no shared caller to pass the value through.
- `recoverFromStaleDeploy` clears the flag every time it runs, whether or not it reloads. A later non-preload error therefore can't trigger a reload from a stale flag.
- Clearing the mark after a successful route load lets a tab that stays open across two deploys recover from both.
- The reload goes to the failed navigation's target path (`fullPath`), not the tab's current location.
