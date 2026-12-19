---
source: src/ui/vuetify/breakpoints.ts
source_sha256: 3142f8d4bca147a3b8979dc071c9bd38d76d3bf3411faa4719b3df3083a74dc4
context_sha256: a4482d08af1691e94478124df9b1f8e021e7f21b35e486296256b33082dd632e
generated_at: 2026-12-19T11:58:38.574316+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/vuetify/breakpoints.ts

## Purpose
Single home for display configuration: the breakpoint thresholds and the width under which Vuetify treats a screen as "mobile". The thresholds mirror Tailwind's (`src/styles/main.css`) so that `useDisplay()`, `VRow`/`VCol` and `sm:`/`md:`/`lg:` classes agree. Vuetify's own defaults don't line up with Tailwind's, so they are overridden here.

## Key elements
- `BREAKPOINTS` — the lower edge of each band in CSS px, as a const object: `xs` 0, `sm` 600, `md` 960, `lg` 1280, `xl` 1920, `xxl` 2560.
- `MOBILE_BREAKPOINT` — `'sm'`. `useDisplay().mobile` is true below this band's edge, so it covers phones, not tablets or small laptops. Vuetify's default is `lg`, which would put 1024 px devices on the phone layout (fullscreen dialogs, touch-sized row buttons).
- `display` — the `{ mobileBreakpoint, thresholds }` block passed to `createVuetify`.

## Relationships
- `src/ui/vuetify/index.ts` — the neighbor most likely to consume `display` for `createVuetify`, as the doc comment describes. This file doesn't import anything.
- `tests/support/e2e/a11y-sweep.ts` and `tests/support/e2e/sweep-state.ts` — listed as graph neighbors, but this file doesn't show how they use it.

## Notes
- Changing a threshold here should be matched in Tailwind's config in `src/styles/main.css`. The two must stay in sync.
- `MOBILE_BREAKPOINT` is not declared `as const`, but its literal `'sm'` is still a valid band name.
