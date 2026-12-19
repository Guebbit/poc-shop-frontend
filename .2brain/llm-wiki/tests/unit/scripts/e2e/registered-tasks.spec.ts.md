---
source: tests/unit/scripts/e2e/registered-tasks.spec.ts
<<<<<<< HEAD
source_sha256: 3c2b1a7493651c89fbec0adc845ea6d8f2e56245c23158f9bfc341c833ca8cba
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:00:42.574491+00:00
=======
generated_at: 2026-12-19T06:44:02.155119+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/registered-tasks.spec.ts

## Purpose
<<<<<<< HEAD
A Vitest spec (Node environment) that loads the real `cypress.config.ts`, runs its `e2e.setupNodeEvents`, and checks which Cypress task names actually get registered. It proves that a module's `src/modules/<name>/tests/e2e/tasks.ts` is discovered the way Cypress will discover it. The file notes that it runs under Vite's loader rather than Cypress's own, so the journeys are the final check.

## Key elements
- `SetupNodeEvents` (type): the slice of `setupNodeEvents` the spec calls, taking an `on` function and a config and returning a Promise.
- `registeredTaskNames()`: dynamically imports `cypress.config.ts` from a computed absolute path and throws a `TypeError` if `e2e.setupNodeEvents` is not a function. It then calls `setupNodeEvents` with a recording `on` and a stub config (`env.liveProfile: false`, `expose: {}`, `specPattern: '**/*.cy.ts'`). Every key of each handler registered via `on('task', …)` is collected, and the function resolves with the collected names.
- Test "always has the shared tasks": asserts the names include `adminApi`, `forgetAdminTokens` and `readScenarioFile`.
- Test "has the payments module's task exactly when that module ships a tasks file": asserts that `postPaymentWebhook` is registered if and only if `src/modules/payments/tests/e2e/tasks.ts` exists (checked with `existsSync`).

## Relationships
No graph neighbors. The spec is self-contained within the dependency graph and does not import any project modules.

## Notes
- The config is imported dynamically from a computed path on purpose. A static import would pull `cypress.config.ts` into the vitest TypeScript project (TS6307).
- Paths are resolved relative to the current working directory, so the spec assumes Vitest runs from the repo root.
- The stub config only contains the keys the setup reads. If `setupNodeEvents` starts reading other config keys, the stub needs updating.
=======
A Vitest spec, run in the `node` environment, that loads the real `cypress.config.ts` and runs its `e2e.setupNodeEvents`. It checks which Cypress task names a run actually registers. In particular, it shows that a module's `src/modules/<name>/tests/e2e/tasks.ts` is found the way Cypress will find it. The header notes that this runs under Vite's loader, not Cypress's own, so the E2E journeys remain the final check.

## Key elements
- `SetupNodeEvents`: a type for the slice of `setupNodeEvents` the spec calls, `(on, config) => Promise<unknown>`.
- `registeredTaskNames()`: dynamically imports `cypress.config.ts` from an absolute path built with `pathToFileURL(path.resolve(...))`.
  - It throws a `TypeError` if `e2e.setupNodeEvents` isn't a function.
  - It calls `setupNodeEvents` with a stub `on` and a stub config: `env: { liveProfile: false }`, `expose: {}`, `specPattern: '**/*.cy.ts'`.
  - The stub `on` collects `Object.keys(handler)` whenever the event is `'task'`.
  - It resolves to the collected names.
- Test "always has the shared tasks": the names must include `adminApi`, `forgetAdminTokens` and `readScenarioFile`.
- Test "has the payments module's task exactly when that module ships a tasks file": `postPaymentWebhook` must be registered if and only if the payments module's `tests/e2e/tasks.ts` file exists under `src/modules/`, checked with `existsSync`.

## Relationships
This file has no graph neighbors and no static imports from the repo. At runtime it loads the repo-root Cypress config through a dynamic import and checks the filesystem for the payments module's tasks file.

## Notes
- The config is imported dynamically on purpose. A static import would pull the Cypress config into the vitest TypeScript project and cause error TS6307.
- The config path and the `existsSync` path are relative to the process working directory, so the tests assume Vitest runs from the repo root.
- The stub config only has the keys the setup reads. If `setupNodeEvents` starts reading other config keys, the stub may need to grow.
>>>>>>> core
