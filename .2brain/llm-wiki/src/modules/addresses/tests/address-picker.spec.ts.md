---
source: src/modules/addresses/tests/address-picker.spec.ts
source_sha256: 167ab8c9729b2879a7e88f500ab370b2337353864b198000879566b27f78708d
context_sha256: 4253f9a4e5598dd1bf34b01b69c1a956ec12fc3fa623597a02a2e49c6c83f21a
generated_at: 2026-12-14T10:39:57.608568+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/address-picker.spec.ts

## Purpose
Vitest unit spec for `AddressPicker.vue`, scoped to its pre-select watcher and checkout-related behavior. The watcher chooses the default (or first) address when the list changes and nothing valid is selected, but never overrides a still-valid manual pick. The spec also covers the add button, the empty state, the billing purpose, and per-viewer reset.

## Key elements
- `anAddress(overrides)`: builds an `Address` fixture (`a1`, Ada Lovelace, London, `default: false`) with any field overridden.
- `mountPicker(addresses, modelValue?, extraProps?)`: seeds the addresses store's `addresses`, mocks `fetchAddresses` to resolve `[]`, and mounts the picker with the Vuetify and i18n plugins. It returns `{ store, wrapper }`. `extraProps` accepts `purpose` (`'shipping'` or `'billing'`) and `sameAsShipping`.
- `lastChosen(wrapper)`: returns the last `update:modelValue` emit payload, or `undefined` if the watcher never emitted. Tests use it to read the watcher's effect.
- `beforeEach`: sets a fresh active Pinia and awaits `loadLocale('en')`.
- Test groups:
  - **Pre-select watcher:**
    - Picks the default entry.
    - Falls back to the first entry.
    - Keeps a valid manual choice.
    - Falls back when the chosen entry vanishes from the store.
    - Drops a restored id only after the book has loaded empty, not before.
  - **Adding at checkout:**
    - Shows the add button, or the empty message.
    - Selects the entry added through this picker's own dialog (after clicking the add button), rather than the default.
    - Does not treat the first load of a book as an add.
  - **Two pickers on one book:** ignores an entry added through the other picker.
  - **Billing purpose:**
    - Uses `billing-address-picker*` test ids.
    - Offers "same as shipping" and leaves it as the standing choice (no emit).
    - Pre-selects the default when `sameAsShipping` is off.
    - Falls back to the default when `sameAsShipping` flips to false.
    - Shows a billing empty state with an add button.
    - Re-fetches for a new viewer and hides the previous viewer's entries.

## Relationships
- `src/modules/addresses/components/AddressPicker.vue`: the component under test, mounted with the Vuetify and i18n plugins. Assertions use its `data-test` attributes (`address-picker-add`, `address-picker-empty`, `billing-address-picker-same`, and so on).
- `src/modules/addresses/stores/addresses.ts`: `useAddressesStore` is seeded and mutated directly (setting its `addresses` state) to drive the watcher. Its `fetchAddresses` is spied on, and the viewer-switch test asserts it is called once on mount.
- `tests/support/stub.ts`: `asStub` builds partial `SessionViewer` objects passed to the session store's `setViewer`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the tests.
- `tests/support/unit/mounted-vm.ts`: `nextRenderTick(wrapper)` awaits re-render after store or prop changes.

## Notes
- A bare `mount` has no real two-way `defineModel` binding, so the tests read the watcher's output from emitted `update:modelValue` events rather than from re-rendered props. This also shows the watcher reads the store's list, not a stale copy of the prop.
- `undefined` from `lastChosen` means "the watcher never assigned", not "cleared". The empty-book restore test instead expects an explicit `[[undefined]]` emit.
- The empty-book test assigns a fresh `[]` to the store's `addresses` to simulate the read answering, which triggers the watcher.
