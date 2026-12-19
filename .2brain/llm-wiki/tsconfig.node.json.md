---
source: tsconfig.node.json
generated_at: 2026-12-19T12:36:02.342534+00:00
model: claude-code:claude-sonnet-5-5
---

# tsconfig.node.json

## Purpose
TypeScript project config for Node-executed code: build/test tool configs, scripts, and Node-side test support files. It is kept separate from the app's browser config so these files get Node types and Node-appropriate module settings. It is type-check only (`noEmit`).

## Key elements
- `extends`: the `@tsconfig/node26` package's `tsconfig.json`, which provides the base Node 26 settings.
- `include`: an explicit allowlist of Node-side files:
  - Tool configs: `vite.config.*`, `vitest.config.*`, `orval.config.*`, `knip.config.*`, `cypress.config.*`.
  - `scripts/**/*.ts`.
  - UI and infrastructure files that Node-side code imports: `src/ui/vuetify/theme.ts`, `src/ui/vuetify/breakpoints.ts`, `src/infrastructure/http/contract-mismatch-text.ts`.
  - E2E task helpers in `tests/support/e2e/`: `layout-task`, `visual-task`, `a11y-task`, `touch-task`, `spec-report`, `admin-api-task`.
  - Lighthouse files: `tests/support/lighthouse/**`, `tests/lighthouse/**`, `src/modules/*/tests/lighthouse.ts`.
  - Other test support: `tests/support/scenario-description.ts`, `tests/support/unit/order-seed.ts`.
  - Per-module Node tests: `src/modules/*/tests/e2e/tasks.ts`, `src/modules/*/tests/node/**/*.ts`.
- `compilerOptions`:
  - `composite: true` and `noEmit: true`.
  - `tsBuildInfoFile` set to `./node_modules/.tmp/tsconfig.node.tsbuildinfo`.
  - `module: ESNext`, `moduleResolution: Bundler`.
  - `types: ["node"]`.

## Relationships
- `vitest.config.ts` and `vitest.config.mutation.ts` match the `vitest.config.*` include pattern, so they are type-checked under this config.
- `tsconfig.cypress.json` is a sibling config. This file includes the Cypress config file pattern and the E2E task helpers, which suggests Cypress's Node-side code is checked here and the Cypress spec code is checked by that config.

## Notes
- `composite: true` requires every file a listed file imports to also be covered by `include`. This is probably why individual files such as `theme.ts` and `contract-mismatch-text.ts` are listed. New Node-side files, or new files they import, must be added to `include`.
- `"types": ["node"]` limits ambient types to Node only, with no DOM types from this config.
