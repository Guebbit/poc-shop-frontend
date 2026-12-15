---
source: src/modules/tasks/tests/helpdesk.spec.ts
source_sha256: 43ca6463c46fac85ee3bb317887832073af7a3863702f43c318edf8c93525ab9
context_sha256: 5fd17ed67efafe649cecadf841dc97e2fe91337bb2bcb40f0398e1685c8fe8e1
generated_at: 2026-12-14T13:02:02.560045+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/helpdesk.spec.ts

## Purpose
Vitest unit tests for `readZammadUrl` in `src/modules/tasks/helpdesk.ts`. They pin down how the Zammad helpdesk URL is resolved from a runtime (container) config and a build-time env var.

## Key elements
- `afterEach` cleanup: deletes `globalThis.__APP_CONFIG` and calls `vi.unstubAllEnvs()`, so each test starts with no runtime config and no stubbed env.
- `describe('readZammadUrl')` with five cases:
  - Returns `undefined` when `VITE_ZAMMAD_URL` is empty and no container config is set.
  - Falls back to the build-time `VITE_ZAMMAD_URL` when no container value exists.
  - Prefers `__APP_CONFIG.ZAMMAD_URL` (container value) over the build-time value.
  - Treats a whitespace-only container value as unset, so the build-time value applies.
  - Treats a whitespace-only build-time value as unset and returns `undefined`.

## Relationships
- Imports and tests only `readZammadUrl` from `../helpdesk` (`src/modules/tasks/helpdesk.ts`), the sole graph neighbor.

## Notes
- Resolution order shown by the tests: container `__APP_CONFIG.ZAMMAD_URL`, then build-time `VITE_ZAMMAD_URL`, then `undefined`.
- Blank values (empty or whitespace-only) count as unset at both levels.
- `__APP_CONFIG` is set through a cast to `{ __APP_CONFIG?: object }`, so the tests don't depend on a global type declaration.
