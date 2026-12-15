---
source: src/ui/molecules/RowDeletedChip.vue
source_sha256: bece90fce8275c0364b7d58fe55830b6b2d2a7501fa6f89010ca6be6bff49cf2
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:29:31.227239+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/RowDeletedChip.vue

## Purpose
A small "Deleted" chip shown on rows of soft-deletable lists (products, users, orders) whose `deletedAt` is set. The component fixes only the chip's appearance and its test hook. The calling list decides when to render it.

## Key elements
- **Component (`<script setup lang="ts">`)**: a presentational Vue single-file component with no props, emits or state.
- **`t` from `useI18n()`** (`vue-i18n`): translates the label with the key `generic.deleted`.
- **Template**: a Vuetify `<v-chip>` with `size="small"`, `variant="tonal"`, `color="warning"` and the class `ml-1`. It carries `data-test="row-deleted"`.

## Relationships
No graph neighbors. The file imports `vue-i18n` for translation. The template relies on Vuetify's `v-chip`, which isn't imported explicitly, so it is presumably registered globally or auto-imported.

## Notes
- The chip does not check `deletedAt` itself. Callers must conditionally render it.
- Tests can find it with `data-test="row-deleted"`.
- The `ml-1` margin assumes the chip sits to the right of other row content.
