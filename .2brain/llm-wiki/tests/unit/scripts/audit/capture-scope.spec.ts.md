---
source: tests/unit/scripts/audit/capture-scope.spec.ts
source_sha256: 7c25abc122816df174b5fbd5181ee1e5e8e8e2b766d42f1de82e8a629e22dcd3
context_sha256: 83e7876d39192810a33dbaa45eb5f334b9ef496a31391d3ab236e77a10e3d276
<<<<<<< HEAD
generated_at: 2026-12-14T14:55:17.096478+00:00
=======
generated_at: 2026-12-19T06:42:57.913983+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/capture-scope.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `scopeToSpecs`, which turns a typed audit scope (empty, module name, `shell`, file path, or `--diff`) into the list of Cypress a11y sweep specs to run. The tests pin down how scopes resolve, when the sweep widens, and when it refuses.

## Key elements
- `modules` fixture: `['cart', 'orders']`.
- `none` / `onlyCartActions`: stubbed `exists` predicates. `none` always returns false. `onlyCartActions` returns true only for `src/modules/cart/tests/e2e/actions.cy.ts`.
- `describe('scopeToSpecs')` cases:
  - **Empty scope**: returns the shell spec `tests/e2e/specs/a11y.cy.ts` followed by each module's `src/modules/<m>/tests/e2e/a11y.cy.ts`.
  - **Module name or `shell`**: returns only that module's or the shell's a11y spec.
  - **File path**: a path under a module's directory (e.g. one beneath `src/modules/orders/views/`) resolves to the owning module (`orders`).
  - **`actions.cy.ts`**: appended after the module's a11y spec only when `exists` says the file exists.
  - **`--diff`**: uses `changedFiles` to pick the touched modules. Unrelated files such as `README.md` are ignored. The result is `{ specs, widened: false }`.
  - **Shared chrome in a diff**: a change to `src/ui/vuetify/index.ts` sets `widened: true` and returns all 3 specs.
  - **Refusals**: throws `RangeError` for a `--diff` that touches no module, and for an unknown scope (`'nope'`).

## Relationships
Imports `scopeToSpecs` from `scripts/audit/design-manual/scripts/capture-scope.ts`, the only module under test. The function's inputs are `{ scope, modules, exists, changedFiles? }`. Its result has `specs` and `widened`. Dependencies are injected, so the tests need no filesystem or git access.

## Notes
- Spec ordering matters: the shell comes first, then modules in the order given, with `actions.cy.ts` after that module's `a11y.cy.ts`.
- With an empty scope and `exists: none`, only a11y specs are returned. In the test of `orders` with `onlyCartActions`, only one spec is returned.
=======
Vitest unit tests for `scopeToSpecs`, which turns a typed scope string into the list of Cypress a11y sweep specs to run. The tests cover empty scope, module names, the shell, file paths, `--diff`, and error cases.

## Key elements
- **Fixtures**: `modules = ['cart', 'orders']`. `none` is an `exists` stub that always returns false. `onlyCartActions` returns true only for the cart module's `actions.cy.ts` under `tests/e2e/`.
- **Empty scope**: returns the shell spec `tests/e2e/specs/a11y.cy.ts` plus `src/modules/<m>/tests/e2e/a11y.cy.ts` for every module.
- **Module name or `shell`**: returns only that module's a11y spec, or only the shell spec.
- **Path scope**: a file path inside a module's directory (the test uses a view file under the orders module) resolves to the owning module's a11y spec.
- **Actions spec**: a module's `actions.cy.ts` is added only when the `exists` callback says it exists. In the test, cart gets two specs and orders gets one.
- **`--diff`**: uses `changedFiles` and keeps only the modules those files touch. It returns `{ specs, widened: false }`, and non-module files such as `README.md` are ignored.
- **Widening**: a diff touching shared chrome (`src/ui/vuetify/index.ts`) sets `widened: true` and returns all 3 specs.
- **Errors**: it throws `RangeError` for a `--diff` that touches no module, and for an unknown scope such as `nope`.

## Relationships
Tests `scopeToSpecs` from `scripts/audit/design-manual/scripts/capture-scope.ts`. Module list, file-existence check and changed files are all passed in as arguments, so the tests need no filesystem or git access.

## Notes
- `scopeToSpecs` takes `{ scope, modules, exists, changedFiles? }`. `exists` is injected, which is how the tests control whether `actions.cy.ts` exists.
- The result has the shape `{ specs, widened }`.
>>>>>>> core
