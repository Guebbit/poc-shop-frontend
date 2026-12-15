---
source: tests/unit/app/router/stale-deploy.spec.ts
source_sha256: 36aaac504801d00fe3552c2d9be787da9a89753bff0eb26d5ec6e2f4af70ae68
context_sha256: 6be23e3bfaa666b6f70ec9bb48c88b61ac392eecdf5754e49fcc87bba25ed34b
generated_at: 2026-12-14T14:40:48.824169+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/stale-deploy.spec.ts

## Purpose
Vitest unit tests for `@/app/router/stale-deploy`. They check that when a lazily-imported route chunk fails to load after a newer deploy, the tab recovers with exactly one reload, to the target the navigation was actually headed for, and never a second time in the same session.

## Key elements
- `makeTarget()`: stub `PreloadErrorSource` that captures the single listener passed to `addEventListener`. Its `fire()` invokes that listener with a fake event that has a mocked `preventDefault`.
- `makeStorage()`: in-memory `Map`-backed stub of `sessionStorage`, exposing only `getItem`, `setItem` and `removeItem`.
- `describe('recoverFromStaleDeploy')`: `beforeEach` creates a fresh storage and a `navigate` mock, then runs these cases:
  - Returns `false` and does not navigate when no preload error was recorded.
  - After `registerStaleDeployRecovery(target)` and `target.fire()`, returns `true` and navigates to the given URL.
  - After one recovery, a second preload error returns `false` and does not navigate, so there is no reload loop.
  - `clearStaleDeployMark(storage)` re-arms recovery, so a later failure reloads again to its own target (`/en/orders`).
  - The preload-error flag is consumed even when the retry was already spent. This is checked by setting the key `app:stale-deploy-reloaded` to `'1'`, calling recover, clearing the mark, and expecting no reload on the next call.

## Relationships
- Tests the exports `registerStaleDeployRecovery`, `recoverFromStaleDeploy`, `clearStaleDeployMark` and the type `PreloadErrorSource` from `@/app/router/stale-deploy`.
- `scripts/lighthouse/evaluate.ts` and `tests/cross-cutting/module-map.spec.ts` are graph neighbors. This file does not import either of them, and no direct interaction is visible in its content.

## Notes
- `recoverFromStaleDeploy` takes the target URL, a `navigate` function and a storage object as arguments, so the tests inject stubs instead of touching real `window` or `sessionStorage`.
- Listener state is set up per test through `registerStaleDeployRecovery` on a fresh stub target.
- The last test hard-codes the storage key `app:stale-deploy-reloaded`, so renaming that key in the implementation would break it.
