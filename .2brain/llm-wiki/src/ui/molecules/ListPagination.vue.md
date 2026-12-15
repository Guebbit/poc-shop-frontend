---
source: src/ui/molecules/ListPagination.vue
source_sha256: 0ea05963fa08ddb2ca392b44f429fb5ea6da97651c9c879b00cb927057e9d3c6
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:29:04.177539+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/ListPagination.vue

## Purpose
A thin wrapper around Vuetify's `v-pagination` for paged lists. It renders nothing when there is one page or fewer, labels the pager for assistive tech, shows fewer page buttons on phones, and rescues keyboard/screen-reader focus if the pager disappears while focus is inside it.

## Key elements
- **Props** (destructured with defaults from `defineProps`):
  - `length` (default `0`): total number of pages.
  - `ariaLabel`: accessible name. It distinguishes multiple pagers on one page, because Vuetify's default name is "Pagination Navigation" for all of them.
  - `focusFallback` (default `'main'`): CSS selector for the element that gets focus when the pager unmounts.
  - `testId` (default `'pagination'`): value for the `data-test` attribute. A page with two pagers names each one.
- **`v-model`** (`defineModel<number>`, default `1`): the current page, one-based. It is bound to `v-pagination`.
- **`mobile`** (from Vuetify's `useDisplay`): when true, `total-visible` is `MOBILE_PAGES` (3). Otherwise it is 7. The comment says seven pages plus arrows is 447 px wide, which is too wide for 320–390 px phone screens.
- **`root` ref and watcher**: watches `length > 1`. On a transition from rendered to not rendered, if `document.activeElement` is inside `root`, it focuses `document.querySelector(focusFallback)` after `nextTick`.
- **Template**: `<div v-if="length > 1" ref="root" class="contents">` wrapping `<v-pagination>` with `density="comfortable"` and `class="mt-4"`.

## Relationships
No graph neighbors. It depends on `vue` (`ref`, `watch`, `nextTick`) and `vuetify` (`useDisplay`, plus the globally registered `v-pagination` component).

## Notes
- The default fallback is the generic `<main>` landmark on purpose. A ui-kit molecule shouldn't know an app's own layout markup, so callers with a more specific target override `focusFallback`.
- The pager can unmount because a filter narrowed the list to one page, possibly the page the user is on. Without the focus handoff, focus would drop to `<body>` and a screen reader would go silent.
- If the fallback selector matches nothing, the optional chaining makes the focus call a silent no-op.
- The `class="contents"` wrapper is there so the `ref` has an element to check for focus containment. The class name suggests `display: contents` (typically a Tailwind utility), but the file doesn't define it.
