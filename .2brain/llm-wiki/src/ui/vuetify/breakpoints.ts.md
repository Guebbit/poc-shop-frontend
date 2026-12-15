---
source: src/ui/vuetify/breakpoints.ts
source_sha256: 3142f8d4bca147a3b8979dc071c9bd38d76d3bf3411faa4719b3df3083a74dc4
context_sha256: d2f9e76c87dd8d92645a99ffe423cfcf0978a8b0f1603bb08cf673902e6b4965
generated_at: 2026-12-14T13:33:17.078939+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/vuetify/breakpoints.ts

## Purpose
Single home for display configuration: the viewport breakpoint thresholds and the width under which Vuetify treats a screen as "mobile". The thresholds mirror Tailwind's (defined in `src/styles/main.css`), so Vuetify's `useDisplay()`, `VRow`/`VCol`, and Tailwind's `sm:`/`md:`/`lg:` classes agree on where the layout changes. Vuetify's own defaults don't line up with Tailwind's, so they are overridden here.

## Key elements
- `BREAKPOINTS`: the lower edge of each band in CSS px: `xs` 0, `sm` 600, `md` 960, `lg` 1280, `xl` 1920, `xxl` 2560 (`as const`).
- `MOBILE_BREAKPOINT`: `'sm'`. `useDisplay().mobile` is true below this band's edge, which means a phone and not a laptop. Vuetify's default is `lg`, which would put 1024 px tablets and small laptops on the phone layout (fullscreen dialogs, touch-sized row buttons).
- `display`: the `{ mobileBreakpoint, thresholds }` block passed to `createVuetify`.

## Relationships
- `src/ui/vuetify/index.ts`: the Vuetify setup, which is where the `display` block is handed to `createVuetify`.
- `src/ui/composables/use-fullscreen-dialog.ts`: related through the dependency graph. The module doc ties the mobile threshold to fullscreen dialogs, but the file's contents don't show how the composable uses these exports.
- `tests/support/e2e/a11y-sweep.ts` and `tests/support/e2e/sweep-state.ts`: E2E sweep helpers linked in the graph. The file's contents don't show how they use these exports.

## Notes
- Keep these values in sync with the Tailwind theme in `src/styles/main.css`. Nothing in this file enforces it.
- The module doc says the layout matrix (`scripts/e2e/viewports.ts`) puts one viewport in each band.
- The rationale for the chosen sizes is in `docs/understand/design-system.md`.
