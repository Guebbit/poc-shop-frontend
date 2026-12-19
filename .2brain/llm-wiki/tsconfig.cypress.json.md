---
source: tsconfig.cypress.json
<<<<<<< HEAD
source_sha256: df71327d7c969e385af6dafa7505830265b26c46d083338f86ab4dd6ee44c1c4
context_sha256: e42ef49de83de9e959fe1aa75e4d6983da681d20c775f3cd083b12eb6e3c1b58
generated_at: 2026-12-14T15:14:15.259180+00:00
=======
generated_at: 2026-12-19T06:50:11.309755+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tsconfig.cypress.json

## Purpose
<<<<<<< HEAD
TypeScript project config for Cypress end-to-end specs, support code, and the Node-side scripts that `cypress.config.ts` imports. It extends `tsconfig.app.json` and is the only project that claims the e2e specs, so they get Cypress' ambient types rather than the app's.

## Key elements
- `extends: ./tsconfig.app.json`: inherits ESNext + DOM libs and the app's compiler settings.
- `include`: an explicit allow-list covering:
  - `tests/e2e/**`, `tests/support/e2e/**`, `tests/lighthouse/**` and `tests/support/lighthouse/**`.
  - Per-domain specs at `src/modules/*/tests/e2e/**` and `src/modules/*/tests/node/**`.
  - Shared support files: `tests/support/stub.ts`, `tests/support/problem-stub.ts` and `tests/support/scenario-description.ts`.
  - `cypress.config.ts` and `scripts/**/*.ts`.
  - Selected generated contract files under `contracts/rest.generated/` (the error-code list and the Zod response schemas).
  - Selected app files: `src/ui/vuetify/theme.ts`, `src/ui/vuetify/breakpoints.ts` and `src/infrastructure/http/contract-mismatch-text.ts`.
- `exclude: []`: clears the inherited exclusions. This is what lets the per-domain `tests/` folders, which the parent config excludes, be included here.
- `compilerOptions.composite: true`: makes this a composite project.
- `compilerOptions.tsBuildInfoFile`: writes build info to `./node_modules/.tmp/tsconfig.cypress.tsbuildinfo`.
- `compilerOptions.types`: `["cypress", "node", "jsdom"]`.

## Relationships
- `cypress.config.ts`: is itself included in this project. Its `specPattern` is why domain e2e specs live inside each module, and the file imports two `scripts/**` files that this config must therefore include.
- `tsconfig.node.json`: a sibling project config in the same graph. This file does not reference it directly.

## Notes
- Every file that is imported by a composite project but not included in it triggers TS6307. That is why many app and contract files are listed individually here even though they are not Cypress code.
- Any new file imported from `cypress.config.ts`, `scripts/**` or the e2e support code must be added to `include`, or the build will fail with TS6307.
- `tests/support/stub.ts` is described in the file's comments as the repo's one sanctioned cast seam, shared with the Vitest project.
=======
TypeScript project config for the Cypress end-to-end tests and the Node-side tooling they rely on. It extends `tsconfig.app.json` but swaps in Cypress' ambient types. It also claims the e2e spec files that the app project excludes (`src/modules/*/tests/**`).

## Key elements
- `extends: ./tsconfig.app.json`: inherits the app's compiler options, including ESNext and DOM libs. The file notes that the project needs the same modern built-ins as the app, such as `String.replaceAll`, `Array.at` and `toSorted`.
- `include`: the files this project type-checks:
  - E2E specs and support: `tests/e2e/**`, `tests/support/e2e/**`, `src/modules/*/tests/e2e/**`, `src/modules/*/tests/node/**`.
  - Lighthouse code: `tests/support/lighthouse/**`, `tests/lighthouse/**`.
  - Shared support files: `tests/support/stub.ts`, `problem-stub.ts` and `scenario-description.ts`.
  - Config and scripts: `cypress.config.ts` and `scripts/**/*.ts`.
  - Generated contract files under `contracts/rest.generated/`: `error-codes.ts` and `schemas.zod.ts`.
  - App files read by the e2e code: `src/ui/vuetify/theme.ts`, `src/ui/vuetify/breakpoints.ts` and `src/infrastructure/http/contract-mismatch-text.ts`.
- `exclude: []`: clears any inherited exclusions.
- `compilerOptions.composite: true`: makes this a composite project, which is why imported files must also be included.
- `tsBuildInfoFile`: `./node_modules/.tmp/tsconfig.cypress.tsbuildinfo`.
- `types: ["cypress", "node", "jsdom"]`: the ambient types used instead of the app's.

## Relationships
- `cypress.config.ts`: included in this project. It imports two files under `scripts/`, so `scripts/**/*.ts` is included to avoid TS6307. Its `specPattern` finds the per-module e2e specs that this project claims.

## Notes
- Composite projects raise TS6307 when a file is imported but not listed in `include`. Most of the broad or odd-looking include entries exist only to avoid that error.
- Several `src/` and `contracts/` files appear here only because e2e support or scripts import them. Examples are the theme and breakpoints, the contract-mismatch text, and the generated error codes and schemas. If an e2e file or script gains a new import, add that file here.
- `tests/support/stub.ts` is described in the file as the repo's one sanctioned cast seam. It is shared with the Vitest project, and `problem-stub.ts` is also checked by the unit project.
- The parent `tsconfig.app.json` excludes `src/modules/*/tests/**`, so this project is the only one covering those specs.
>>>>>>> core
