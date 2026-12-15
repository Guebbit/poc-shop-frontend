---
source: tests/unit/scripts/audit/capture-scope.spec.ts
source_sha256: 7c25abc122816df174b5fbd5181ee1e5e8e8e2b766d42f1de82e8a629e22dcd3
context_sha256: 83e7876d39192810a33dbaa45eb5f334b9ef496a31391d3ab236e77a10e3d276
generated_at: 2026-12-14T14:55:17.096478+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/capture-scope.spec.ts

## Purpose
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
