---
source: src/modules/payments/composables/use-row-select.ts
source_sha256: 6f0727cce4b83e56e07ae63288301bc43f00ba6c076aa1ade3aa7f258226c5b4
context_sha256: fcea17cdec19873a4c1d1551e56256ba6f01fc726b227a0a6c4608a2b2c02b85
generated_at: 2026-12-14T12:11:00.866779+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/composables/use-row-select.ts

## Purpose
Provides a Vue composable for tables whose rows *open* something (for example, a detail view) instead of staying highlighted. The table's selection model is read once, passed on as the matching row, and then cleared. The same row can therefore be selected and opened again.

## Key elements
- **`useRowSelect<TRow extends { id: string }>(rows, onPick)`**: the only export.
  - `rows`: a `Ref<TRow[]>` holding the rows the table shows.
  - `onPick`: a callback called with the row whose id was selected.
  - Returns a `Ref<string | undefined>`, which the caller binds as the table's selection `v-model`.
- Internal `selectedId` ref: holds the id the table just selected. It is cleared straight away.

## Relationships
The neighbor list gives no import or call details for this file. Its only visible contract is the returned ref, meant to be bound as a table's selection `v-model`. The neighbors `AwaitingTransfersTable.vue` and `PaymentsTable.vue` are table components, so they are the likely consumers. `index.ts` is the payments module entry. I can't confirm from this file how any of them use the composable.

## Notes
- Row lookup happens when the selection changes. The watcher finds the first row in `rows.value` whose `id` matches.
- The selection is reset to `undefined` *before* `onPick` runs. Setting it to `undefined` fires the watcher again, but that run returns early.
- If no row matches the id, the selection is still cleared and `onPick` is not called.
- Re-selecting the same row works because the ref goes back to `undefined` after each pick.
