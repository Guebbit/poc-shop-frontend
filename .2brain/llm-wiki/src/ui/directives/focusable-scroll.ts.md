---
source: src/ui/directives/focusable-scroll.ts
source_sha256: 1ce5d42f99aa61cd0e6d1011bb32fa68f2def9373afc1d902480cc11b5e12f34
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:27:18.861922+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/directives/focusable-scroll.ts

## Purpose
Vue directive that makes the horizontally scrolling inner wrapper of a Vuetify `v-table` reachable by keyboard and nameable for screen readers. `v-table` scrolls inside a `.v-table__wrapper` div that offers no way to focus or label it, so keyboard users can't scroll it (axe rule `scrollable-region-focusable`). The directive is applied to the `v-table` and fixes up that inner div.

## Key elements
- `vFocusableScroll` — `Directive<HTMLElement, string | undefined>`. The value is the region's accessible name. Usage: `<v-table v-focusable-scroll="'Revenue'">`.
  - `mounted` — finds `.v-table__wrapper` inside the element and sets `tabIndex = 0`. If a name was given, it also sets `role="region"` and `aria-label`.
  - `updated` — if the wrapper exists and a value is present, it updates `aria-label` to match the current value.
- `WRAPPER_SELECTOR` (private) — `'.v-table__wrapper'`, Vuetify's class for the scroller. The query is marked `css-allow vuetify-dom-query` because `VTable` provides no prop, slot or ref for it.

## Relationships
No dependency-graph neighbors. The only import is the `Directive` type from `vue`. It depends on Vuetify's `v-table` DOM structure at runtime.

## Notes
- Without a name, the wrapper is focusable but gets no `role="region"` or label, so it isn't announced as a landmark.
- If the wrapper isn't found, both hooks do nothing.
- `updated` only changes `aria-label`. It doesn't add `role="region"` if the directive was first mounted without a name. It also never removes the label if the value later becomes empty.
- The directive depends on Vuetify's internal class name, so a Vuetify change to `.v-table__wrapper` would silently stop it working.
