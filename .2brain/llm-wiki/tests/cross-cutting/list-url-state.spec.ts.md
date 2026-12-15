---
source: tests/cross-cutting/list-url-state.spec.ts
source_sha256: 2ae8d50d11cca11496299c9f1a1e1c62257484659ca62ebf8578959868a26d57
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:37:33.772748+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/list-url-state.spec.ts

## Purpose
A Vitest architecture test that enforces one rule: every module component that mounts `<ListPagination` must call `useListUrlState`, so a paged list's filters and page live in the URL (bookmarkable, reloadable, shareable). Pages that legitimately keep no URL state must be listed, with a reason, in an allowlist.

## Key elements
- `REPO_ROOT`: repo root, resolved two levels above the test file.
- `sourceFiles()`: lists all `.vue` and `.ts` files under `src`, repo-relative, excluding any path containing a `tests` directory segment.
- `sourceOf(file)`: reads a repo-relative file as UTF-8 text.
- `NO_URL_STATE`: a read-only map of exempt file paths to the reason each has no URL state. Current entries:
  - `AwaitingTransfersTable.vue`
  - `PreorderProductsTable.vue`
  - `ProfileConsultations.vue`
  - `LocalesDictionary.vue`
  - `WebhookDeliveriesFilters.vue`, which only holds the filter form. Its parent page, `WebhookDeliveries.vue`, owns the URL state.
- `pagedFiles()`: the population under test. These are `.vue` files under `src/modules/` whose source contains `<ListPagination`.
- Test "finds the paged lists it means to check": a canary. It requires at least `max(1, floor(enabledModules.length / 3))` paged files, so a renamed pager can't leave the sweep empty and passing.
- Test "has every paged list call `useListUrlState`, or say why not": fails if any paged file lacks the text `useListUrlState(` and isn't in `NO_URL_STATE`.

## Relationships
Imports `enabledModules` from `@/modules` to scale the canary's minimum count to the modules in the current build. It otherwise scans the source tree directly through the filesystem and doesn't import the components or the composable.

## Notes
- Detection is a plain substring match on file text (`<ListPagination`, `useListUrlState(`). It does no parsing, so a mention in a comment would count.
- Only `src/modules/**/*.vue` files are checked.
- To exempt a new page, add it to `NO_URL_STATE` with a reason. Otherwise wire it through `useListUrlState`.
