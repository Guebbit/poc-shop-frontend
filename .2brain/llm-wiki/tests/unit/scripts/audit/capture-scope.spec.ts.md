---
source: tests/unit/scripts/audit/capture-scope.spec.ts
source_sha256: 7c25abc122816df174b5fbd5181ee1e5e8e8e2b766d42f1de82e8a629e22dcd3
context_sha256: 83e7876d39192810a33dbaa45eb5f334b9ef496a31391d3ab236e77a10e3d276
generated_at: 2026-12-19T12:25:54.900810+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/capture-scope.spec.ts

## Purpose
Vitest unit tests for `scopeToSpecs`, which turns a typed audit scope (empty, a module name, `shell`, a file path, or `--diff`) into the list of Cypress a11y sweep specs to run.

## Key elements
- **Fixtures**: `modules = ['cart', 'orders']`. `none` is an `exists` stub that always returns false. `onlyCartActions` returns true only for `src/modules/cart/tests/e2e/actions.cy.ts`.
- **Empty scope**: returns the shell spec `tests/e2e/specs/a11y.cy.ts`, then each module's `src/modules/<m>/tests/e2e/a11y.cy.ts`.
- **Module name or `shell`**: returns just that module's a11y spec, or just the shell spec.
- **Path scope**: a file path under a module's directory (the test uses a `.vue` file under `src/modules/orders/views/`) resolves to the owning module's a11y spec.
- **`actions.cy.ts`**: added after the module's a11y spec only when `exists` says the file exists. In the test, `cart` gets two specs and `orders` gets one.
- **`--diff`**: uses `changedFiles` to select the modules touched, ignoring unrelated files like `README.md`. The result is `{ specs, widened: false }`.
- **Widening**: a diff touching shared chrome (`src/ui/vuetify/index.ts`) sets `widened: true` and returns all 3 specs.
- **Errors**: `--diff` with no module-matching files, or an unknown scope (`'nope'`), throws `RangeError`.

## Relationships
- Imports `scopeToSpecs` from `scripts/audit/design-manual/scripts/capture-scope.ts`, the only module under test. The file's header comment names it and describes its role.
- The tests inject `modules`, `exists`, and `changedFiles`, so no filesystem or git access is needed.

## Notes
- The `exists` callback is the only way file presence is checked in these tests.
- Results from `scopeToSpecs` have the shape `{ specs, widened }`.
