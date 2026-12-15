---
source: tests/unit/ui/row-deleted-chip.spec.ts
source_sha256: b18d0e71ed0388339ccfa05c1fb7d8d488740ab893e80008bfcafc894ec657b3
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:11:11.542011+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/row-deleted-chip.spec.ts

## Purpose
Vitest unit spec for `RowDeletedChip.vue`, the "Deleted" marker shown on soft-deleted rows. It pins down the parts of the component that the caller doesn't control: the label text, the chip styling, and the `row-deleted` test hook that e2e specs rely on. The caller owns the `v-if`, so visibility is not tested here.

## Key elements
- `beforeAll(() => loadLocale('en'))` — loads the English locale before any test runs.
- `mountChip()` — mounts `RowDeletedChip` with the `vuetify` and `i18n` plugins.
- Test "shows the generic 'deleted' label" — the chip's text equals `enMessages.generic.deleted`.
- Test "carries the row-deleted test hook" — an element matching `[data-test="row-deleted"]` exists.
- Test "is a small tonal warning chip" — the `VChip` component's props match `size: 'small'`, `variant: 'tonal'` and `color: 'warning'`.

## Relationships
No graph neighbors are listed, so no interactions with other files in the dependency graph are documented. The spec imports third-party libraries (`vitest`, `@vue/test-utils`, and `VChip` from `vuetify/components`, used to locate the inner chip and check its props), along with the application's Vuetify and i18n setup modules.

## Notes
- The label assertion reads from the English locale messages rather than a hard-coded string, so the test follows copy changes. It breaks only if the `generic.deleted` key is removed or moved.
- The `data-test="row-deleted"` attribute is a contract with the e2e specs. Renaming it breaks those specs.
