---
source: tests/unit/scripts/e2e/registered-tasks.spec.ts
generated_at: 2026-12-19T12:28:24.696170+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/registered-tasks.spec.ts

## Purpose
A Vitest spec, run in the Node environment, that loads the real `cypress.config.ts` and runs its `e2e.setupNodeEvents`. It then checks which Cypress task names actually get registered. This shows that a module's `src/modules/<name>/tests/e2e/tasks.ts` is discovered the way Cypress will discover it. The header notes that it runs under Vite's loader rather than Cypress's own, so the journeys are the final check.

## Key elements
- `SetupNodeEvents`: a type for the slice of `setupNodeEvents` the spec calls, `(on, config) => Promise<unknown>`.
- `registeredTaskNames()`:
  - It dynamically imports `cypress.config.ts` from an absolute path built with `path.resolve` and `pathToFileURL`.
  - It throws a `TypeError` if `e2e.setupNodeEvents` is not a function.
  - It calls `setupNodeEvents` with a stub `on` and a stub config: `env: { liveProfile: false }`, `expose: {}`, `specPattern: '**/*.cy.ts'`.
  - The stub `on` collects `Object.keys(handler)` whenever the event is `'task'`.
  - It resolves to the collected names.
- Test "always has the shared tasks": expects the names to include `adminApi`, `forgetAdminTokens` and `readScenarioFile`.
- Test "has the payments module's task exactly when that module ships a tasks file": expects `postPaymentWebhook` to be registered if and only if `src/modules/payments/tests/e2e/tasks.ts` exists, checked with `existsSync`.

## Relationships
None in the dependency graph. The spec has no static imports of project files. It reads `cypress.config.ts` at runtime through a dynamic import and checks the filesystem for a payments tasks file, but it has no graph-level link to either.

## Notes
- The dynamic import is deliberate. A static import would pull `cypress.config.ts` into the vitest TypeScript project and cause error TS6307.
- Paths are relative to the process working directory, so the spec assumes Vitest runs from the repo root.
- The stub config contains only the keys the setup reads. If `setupNodeEvents` starts reading other config keys, the stub must be extended.
