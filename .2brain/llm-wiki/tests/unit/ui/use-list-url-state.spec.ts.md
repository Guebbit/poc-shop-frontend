---
source: tests/unit/ui/use-list-url-state.spec.ts
source_sha256: b5543365e77acd0c30e3dd1b027561d24290cb761e86ce575977eb3df2a00242
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:12:52.524329+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-list-url-state.spec.ts

## Purpose
Vitest unit tests for the `useListUrlState` and `useListSearch` composables, plus the `parseUrlParameter` helper. They run against a real `vue-router` with `createMemoryHistory`, so the query the composables write is what a real navigation would carry. Plain refs stand in for a store's `filters`, `pageCurrent` and page size.

## Key elements
- `TestFilters`: synthetic filter shape with one field per supported kind (`text` string, `minPrice` number, `active` boolean, `status` closed set).
- `mountList(query, stored)`: pushes the router to `query`, then mounts a host component that wires both composables to fresh refs and a `vi.fn` search. It resolves to `{ wrapper, router, filters, page, pageSize, search }`. `useListSearch` is given `sync` as its `onApplied` callback.
- `mountTwoLists(query)`: mounts a host with two `useListUrlState` instances using prefixes `one` and `two`.
- `describe('parseUrlParameter')`: covers string, number and boolean parsing, with empty or invalid input giving `undefined`. A closed-set param accepts only its listed members.
- `describe('useListUrlState — the load')`: tests initial hydration from the URL.
  - An unrelated URL leaves the store untouched.
  - A deep link replaces the filters, page and page size.
  - Invalid values (`minPrice=lots`, `status=hacked`, `page=-2`) are dropped.
- `describe('useListUrlState — sync')`: tests writing to the URL.
  - Only filters that hold a value are written. `0` and `false` are kept as `'0'` and `'false'`.
  - `page` is written only when it is past the first page.
  - A page change is written without calling `sync`.
  - `pageSize` is written only when it differs from its starting value.
  - Query keys the page does not own, such as `utm`, are preserved.
- `describe('useListUrlState — prefix')`: each list reads only its own prefixed keys and writes prefixed keys. It keeps the other list's keys.
- `describe('useListSearch')`:
  - `handleSearch` resets the page to 1, syncs the URL, then calls `search()` with no arguments.
  - `handleReset` clears the filters, resets the page to 1, and calls `search(true)` to force a fetch past the cache.
- `refusedAtCompileTime`: a never-called function holding `@ts-expect-error` lines. The wrapping `it` only asserts it is a function.

## Relationships
This file has no graph neighbors. It is a standalone spec that imports the composables under test (`useListUrlState`, `parseUrlParameter`, `useListSearch`) and uses `vue`, `vue-router` and `@vue/test-utils`.

## Notes
- URL writes are asynchronous. Tests use `vi.waitFor` to wait for `router.currentRoute.value.query`.
- The compile-time checks only work if the file is type-checked. It fails type-checking if a `@ts-expect-error` stops being an error. The cases covered are:
  - a `never`-typed field still accepts a closed set of values;
  - a required filter field is refused by `useListSearch`, because clearing the filters with `{}` would not satisfy it;
  - a `params` kind that disagrees with the field type is refused.
- The JSDoc for `mountTwoLists` sits inside the `prefix` describe block, above the first `it`, not above the function.
