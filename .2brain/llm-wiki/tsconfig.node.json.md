---
source: tsconfig.node.json
generated_at: 2026-12-14T15:14:29.813632+00:00
model: claude-code:claude-sonnet-5-5
---

# tsconfig.node.json

## Purpose
TypeScript project config for the Node-side code in the repo: build/tooling configs, scripts, and test-support code that runs in Node rather than the browser. It type-checks these files only (`noEmit`) against Node 26 defaults.

## Key elements
- `extends`: the `@tsconfig/node26` package's base `tsconfig.json`, which supplies the Node 26 settings.
- `include`: an explicit allowlist of Node-run files:
  - Tool configs: `vite.config.*`, `vitest.config.*`, `orval.config.*`, `knip.config.*`, `cypress.config.*`.
  - `scripts/**/*.ts`.
  - A few UI/infrastructure files shared with configs: `src/ui/vuetify/theme.ts`, `src/ui/vuetify/breakpoints.ts`, `src/infrastructure/http/contract-mismatch-text.ts`.
  - Cypress task helpers in `tests/support/e2e/` (layout, visual, a11y, touch, spec-report, admin-api).
  - Lighthouse code: `tests/support/lighthouse/**`, `tests/lighthouse/**`, `src/modules/*/tests/lighthouse.ts`.
  - Other test support: `tests/support/scenario-description.ts`, `src/modules/*/tests/e2e/tasks.ts`, `src/modules/*/tests/node/**/*.ts`.
- `compilerOptions`:
  - `composite: true` and `noEmit: true`.
  - `tsBuildInfoFile` is `./node_modules/.tmp/tsconfig.node.tsbuildinfo`.
  - `module: ESNext` with `moduleResolution: Bundler`.
  - `types: ["node"]`, so only Node globals are loaded.

## Relationships
- `vitest.config.ts` and `vitest.config.mutation.ts` match the `vitest.config.*` include pattern, so they are type-checked under this config.
- `tsconfig.cypress.json` is a sibling config. This file also covers the Cypress config (matched by the `cypress.config.*` pattern) and the Node-side e2e task helpers, which suggests `tsconfig.cypress.json` handles the spec/browser side. That split is inferred from the include lists, not stated in the file.

## Notes
- Nothing is picked up automatically: new Node-side files must be added to `include` to be type-checked.
- `composite: true` with `noEmit: true` means it is meant to be used as a project reference, with only the `.tsbuildinfo` file written under the `node_modules` temp directory.
