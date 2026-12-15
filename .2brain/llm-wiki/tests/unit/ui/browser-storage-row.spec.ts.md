---
source: tests/unit/ui/browser-storage-row.spec.ts
source_sha256: 6af78092b25c2decd5845efc9816ee69bff636606f80ec71c557e81b7ee36e27
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:07:45.214440+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/browser-storage-row.spec.ts

## Purpose
Vitest unit tests for the `BrowserStorageRow.vue` component, which renders one row of the cookies-and-storage table. The row's cells are translation keys, so the tests don't assert on them. They cover only the default slot that the table's owner can fill, which is rendered beside the name in the row header (`<th>`).

## Key elements
- **`beforeAll(() => loadLocale('en'))`**: loads the English locale so the row's translations resolve.
- **`item`**: the first entry of `BROWSER_STORAGE_ITEMS`, used as a real table item so its translations exist. The file throws at load time if the table is empty.
- **`mountRow(slots)`**: creates a `<tbody>`, appends it to `document.body`, and mounts `BrowserStorageRow` into it with `props: { item }`, the optional default slot, and the `i18n` plugin. The `<tbody>` is needed because a `<tr>` is only valid inside a table.
- **Test "renders the slot content beside the name in the row header"**: mounts with a slotted `<span data-test="extra">`. It expects the span inside `th` to have the text `only here`. It also expects `th code` to show `BROWSER_STORAGE_NAME[item.id]`.
- **Test "renders just the name when nothing is slotted"**: mounts with no slot. It expects the `th` text to equal `BROWSER_STORAGE_NAME[item.id]` exactly.

## Relationships
- This file has no graph neighbors; it is not linked to any other file in the dependency graph.

## Notes
- Each test calls `wrapper.unmount()` at the end. The mounted `<tbody>` is appended to `document.body` and is not removed afterwards.
- The name assertions compare against `BROWSER_STORAGE_NAME[item.id]`, not a hardcoded string. The tests therefore don't depend on which item comes first.
