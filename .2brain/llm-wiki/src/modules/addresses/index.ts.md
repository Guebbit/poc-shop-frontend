---
source: src/modules/addresses/index.ts
source_sha256: b0e9e02e6af093df7397e6d91fba0d2022f6325e017e1a81ab86aa9665bde204
context_sha256: 8dc02954ca02c41ac546420727b78e7f8368892c3fe003d735579e068951927e
generated_at: 2026-12-14T10:38:52.145631+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/index.ts

## Purpose
Public barrel for the `addresses` module. It defines the set of exports that sibling modules may import, so other authors reuse existing logic instead of copying it.

## Key elements
- `export * from './stores/addresses'`: re-exports everything from the addresses store.
- `AddressFormDialog`: re-export of the default export of `src/modules/addresses/components/AddressFormDialog.vue`.
- `AddressPicker`: re-export of the default export of `src/modules/addresses/components/AddressPicker.vue`.
- `ProfileAddresses`: re-export of the default export of `src/modules/addresses/components/ProfileAddresses.vue`.

## Relationships
- `src/modules/addresses/stores/addresses.ts`: all of its named exports are re-exported through a wildcard.
- `src/modules/addresses/components/AddressFormDialog.vue`, `src/modules/addresses/components/AddressPicker.vue` and `src/modules/addresses/components/ProfileAddresses.vue`: each component's default export is re-exported under a named export.

## Notes
- Unused exports are allowed on purpose. An unused export costs nothing, while a missing one leads the next author to copy the logic.
- Some files are never published through this barrel: routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also left out unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The rule behind this is documented in `docs/understand/strategic-ddd.md` §5.
