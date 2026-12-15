---
source: src/app/router/announcer.ts
source_sha256: b2a474138ebcc95cd86b87eecbb43d7a813dae802d263d3bb8c9d3b9d56144b5
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:53:00.967061+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/router/announcer.ts

## Purpose
Holds small router-owned state used for accessibility after navigation. It exposes the last page title for a visually-hidden live region (so screen-reader users hear page changes, WCAG 4.1.3) and a one-shot flag for moving focus to the main landmark after a real page change. It is a module-level state holder rather than a store, because only the router writes this state and only one consumer renders it.

## Key elements
- `routeAnnouncement` — a `ref('')` with the title to announce, rendered inside a visually-hidden `role="status"` region.
- `announceRouteChange(title)` — sets `routeAnnouncement` to `''`, then to `title` inside `nextTick`. It returns the `nextTick` promise so callers can wait for the announcement to land.
- `MAIN_CONTENT` — the selector `'main[data-main-content]'`, which matches the `<v-main data-main-content>` element in the layout.
- `requestMainFocus()` — sets a module-level `mainFocusPending` flag.
- `consumeMainFocus()` — if the flag is set and the main element exists, clears the flag, calls `focus({ preventScroll: true })` and returns `true`. Otherwise it returns `false`.

## Relationships
No graph neighbors are listed, and the file imports only `nextTick` and `ref` from `vue`. Its comments describe the router calling `requestMainFocus` from `afterEach`, but no router file is among the supplied neighbors.

## Notes
- The clear-then-set sequence in `announceRouteChange` is intentional. Assigning an identical string is a Vue no-op, and two assignments in the same tick collapse into one DOM patch. Without the clear, repeated identical titles would not re-trigger the screen reader.
- The focus request is split from its consumption because `afterEach` fires before the new view's content has rendered into `<v-main>`. The flag carries the request across that gap, and `consumeMainFocus` runs a tick later.
- `consumeMainFocus` leaves the flag set if `<main data-main-content>` is not in the DOM, so a later call can still succeed.
- `mainFocusPending` is plain module state, not reactive.
