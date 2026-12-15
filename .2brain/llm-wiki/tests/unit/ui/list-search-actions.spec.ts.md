---
source: tests/unit/ui/list-search-actions.spec.ts
source_sha256: 61dc0e24d7506e0609d90477479455d19a347eccab39d5bc78c764e24cd67217
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:10:31.979586+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/list-search-actions.spec.ts

## Purpose
Vitest unit spec for `ListSearchActions.vue`, the Search/Reset button row that closes every admin list's filter form. It pins down the component's contract: Search submits the enclosing form, Reset emits an event, `loading` spins Search and locks Reset, and the default slot renders after both buttons.

## Key elements
- `mountRow(props, slot)` — helper that mounts `ListSearchActions` with optional props and an optional default slot, using the `vuetify` and `i18n` plugins.
- `beforeAll(() => loadLocale('en'))` — loads the English locale before the tests run.
- **The buttons** — Search has `type="submit"` and Reset has `type="button"`, found via `data-test="search-submit"` and `data-test="search-reset"`. Clicking Reset emits `reset` once. Clicking Search emits nothing, since the enclosing form owns the search.
- **Hook prefix** — `hookPrefix: 'refunds'` produces `refunds-search-submit` and `refunds-search-reset`, and the unprefixed hooks no longer exist. This keeps two rows on one page distinct.
- **Loading** — with no `loading` prop, Reset has no `disabled` attribute and Search lacks the `v-btn--loading` class. With `loading: true`, Reset is disabled and Search has `v-btn--loading`.
- **The slot** — default slot content renders after both buttons. The `data-test` order is `search-submit`, `search-reset`, `create-link`.

## Relationships
- No graph neighbors are listed; the file is self-contained within the dependency graph.
- It imports the component under test plus `@/ui/vuetify` and `@/i18n` (`i18n`, `loadLocale`) for mount plugins and locale setup, but none of these are recorded as graph neighbors.

## Notes
- Tests use `data-test` attributes as selectors, not button text.
- The tests do not submit a real form. "Search submits the form" is covered only by checking `type="submit"` and that no event is emitted.
