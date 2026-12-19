---
source: tests/unit/ui/browser-storage-row.spec.ts
generated_at: 2026-12-19T12:31:10.280957+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/browser-storage-row.spec.ts

## Purpose
Vitest unit spec for `BrowserStorageRow.vue`, one row of the cookies-and-storage table. The row's cells are translation keys, so the spec only asserts what the table owner adds: the default slot, which renders beside the name in the row header (`th`).

## Key elements
- `beforeAll(() => loadLocale('en'))`: loads the English locale so the item's translations exist.
- `item`: the first entry of `BROWSER_STORAGE_ITEMS`, a real table item. The file throws at load time if the table is empty.
- `mountRow(slots)`: creates a `<tbody>`, appends it to `document.body`, and mounts the row with `props: { item }`, the optional default slot, the `i18n` plugin, and `attachTo` the tbody. A `<tr>` is only valid inside a table, hence the tbody.
- Test "renders the slot content beside the name in the row header": slotted `<span data-test="extra">` is found inside `th`, and `th code` text equals `BROWSER_STORAGE_NAME[item.id]`.
- Test "renders just the name when nothing is slotted": the `th` text equals `BROWSER_STORAGE_NAME[item.id]`.

## Relationships
- The dependency graph lists no neighbors for this file.
- Through imports, it exercises the `BrowserStorageRow.vue` component and draws its test data from the browser-storage module and its translations from the i18n module.

## Notes
- Each test calls `wrapper.unmount()` at the end. The tbody it was attached to stays in `document.body`.
- Name text is compared against `BROWSER_STORAGE_NAME`, not a hardcoded string, so the tests follow the data.
