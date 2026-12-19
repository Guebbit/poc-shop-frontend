---
source: src/modules/returns/routes.ts
source_sha256: e83a1bd7c09ebf709017a1411f600f590600ff93be23754f4c66176163375d7f
context_sha256: d5b00eaf70ab11869af01b78809351543e72cf32e444c88284bef3c9c3f5e99b
generated_at: 2026-12-19T11:42:18.748459+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/routes.ts

## Purpose
Route table for the returns module. It defines three lazily loaded pages: the returns list, a staff queue over that list, and a single return's page. Access is gated by a session (`access: 'auth'`). Only the staff queue needs an additional permission.

## Key elements
- **Default export**: an array of `RouteRecordRaw` records, checked with `satisfies RouteRecordRaw[]`.
- **`ReturnsList`** (`returns`): the list view. The server decides what it contains: a customer's own returns, or every return for staff. Title key is `returns-list-page.page-title`.
- **`SalesReturns`** (`sales/returns`): the staff queue. It reuses the `ReturnsList.vue` component. It requires `can: ['read', 'Return']`, which only staff hold. Title key is `returns-list-page.page-title-sales`. It is a separate route so the admin menu can have its own entry and badge.
- **`ReturnTarget`** (`returns/:id`): the detail page, loaded from `ReturnTarget.vue`. It has `props: true`, so the `id` param is passed to the component as a prop.

## Relationships
- `src/modules/returns/module.ts` is the module definition in the same folder. It is the likely consumer of this route table, mounted through the app's module registry. This file doesn't import it.
- `src/modules/returns/tests/routes.spec.ts` is the spec for this route table.

## Notes
- Route `meta` uses `access`, `can` and `title`. `title` holds an i18n key.
- Paths are relative (no leading slash), so they resolve under the parent the module registry mounts them on.
- Components are loaded with dynamic imports from `./views/` (`ReturnsList.vue`, `ReturnTarget.vue`).
- Route records only gate who can reach a page. What a caller may do to a return is governed by `Return.actions`, not by these routes.
