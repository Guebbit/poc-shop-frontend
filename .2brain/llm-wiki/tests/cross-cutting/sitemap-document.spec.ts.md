---
source: tests/cross-cutting/sitemap-document.spec.ts
source_sha256: 3416526e8cb1fe5be88e8607859890c079ac9e32c77563ce02fdbe1ee8d5c67e
context_sha256: 3d0d447f0f51a40ca441e3c78ab9505e1d50054ff882c8e4a49d7f872b93a0ea
generated_at: 2026-12-14T13:40:37.849810+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/sitemap-document.spec.ts

## Purpose
Generates and guards the route table in `docs/understand/sitemap.md`. The table is built from the route records of the enabled modules. As a test, it fails if the page has drifted from the routes. With `UPDATE_SITEMAP=1`, it rewrites the generated block. It is a Vitest spec rather than a script because the route records lazy-load `.vue` views through `@/` aliases, which only the Vitest/Vite pipeline resolves.

## Key elements
- `PAGE`, `START`, `END`: the path to `docs/understand/sitemap.md` and the `<!-- sitemap:start -->` / `<!-- sitemap:end -->` markers that delimit the generated block.
- `viewOf(route)`: gets the view file (`views/<File>.vue`) by regex-matching the stringified lazy loader. It returns `—` for routeless components.
- `pageLinkOf(moduleName)`: builds the `../modules/<name>.md` link used in the Module column.
- `cellsOf(moduleName, route)`: builds one row's cells: module link, path, route name, access (default `public`), permission (`meta.can` joined with a space, else `—`), and view.
- `expectedRows()`: flattens `enabledModules` into rows, in module order and then route order.
- `markdownRow(cells)`: formats cells as a markdown table row.
- `expectedBlock()`: builds the full block: header, separator, rows, and an "N screens across M modules." sentence.
- `currentBlock(text)`: extracts the text between the markers, or returns `undefined` if a marker is missing.
- `normalised(block)`: reduces a block to trimmed cell lists plus the count line, dropping the separator row.
- Tests:
  - "lists exactly the routes the enabled modules contribute" compares the page against the expected block, or rewrites it in update mode.
  - "is checking a real population" asserts that at least one row exists.

## Relationships
- Imports `enabledModules` from `@/modules` and reads each module's `name` and `routes`. This is the single source for the table.
- `src/modules/shop-tasks/tests/notices.spec.ts` is a related spec in the graph. Nothing in this file calls it directly. A module such as shop-tasks contributes rows only through `enabledModules`.

## Notes
- Regenerate with `UPDATE_SITEMAP=1 npx vitest run tests/cross-cutting/sitemap-document.spec.ts`, then run `npx prettier --write docs/understand/sitemap.md` to align the columns.
- The comparison is on cell lists rather than raw text, so Prettier's padding never causes a failure.
- In update mode the first test returns early without asserting. Writing the file assumes both markers already exist. If they are missing, the write is not guarded.
- `viewOf` depends on how Vite's SSR transform renders dynamic imports. A route whose component is not a function, or whose loader source has no `views/*.vue` path, shows `—`.
