---
source: tests/cross-cutting/list-url-state.spec.ts
source_sha256: ab05a3a1bece2e382b4ac26ea8d062a08412a95186b4b61ad7e6782f7b926e13
context_sha256: 75908159e6cd46790918ac6fd9aa511b63eded08338206754bbb063897f4d570
generated_at: 2026-12-19T12:01:16.678988+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/list-url-state.spec.ts

## Purpose
An architecture-guard test (Vitest) that enforces one rule: every module component that mounts `<ListPagination` must call `useListUrlState(`, so filters and page live in the URL (bookmarkable, reloadable, shareable). Pages with nothing worth keeping in the URL must be listed in an allowlist with a reason.

## Key elements
- `REPO_ROOT`: repo root, resolved two levels above this file.
- `sourceFiles()`: recursively lists `.vue`/`.ts` files under `src`, repo-relative, excluding any path with a `tests` segment.
- `sourceOf(file)`: reads a repo-relative file as UTF-8.
- `NO_URL_STATE`: read-only map of exempt file paths to the reason each has no URL state. Examples are fixed-order queues, add-only histories, client-side filters, a panel inside a profile, and a filter form whose parent page (`WebhookDeliveries.vue`) owns the state.
- `pagedFiles()`: the rule's population. These are `.vue` files under `src/modules/` whose source contains `<ListPagination`.
- Test "finds the paged lists it means to check": a canary. It asserts `pagedFiles().length` is at least `max(1, floor(enabledModules.length / 3))`, so a renamed pager can't leave the sweep empty and passing.
- Test "has every paged list call `useListUrlState`, or say why not": asserts the list of paged files that lack `useListUrlState(` and aren't in `NO_URL_STATE` is empty.

## Relationships
- Imports `enabledModules` from `@/modules` to scale the canary floor to the modules in the current build.
- The graph lists `tests/unit/scripts/mutation/ci/waves.spec.ts` as a neighbor. This file shows no direct import or call involving it.

## Notes
- Detection is a plain substring match (`<ListPagination`, `useListUrlState(`), not a parse. A mention in a comment or string would count.
- To add a paged page without URL state, add it to `NO_URL_STATE` with a reason.
- The exemption list is keyed by exact repo-relative paths, so renaming or moving an exempt file means updating it.
