---
source: src/ui/composables/use-touch-friendly-size.ts
<<<<<<< HEAD
generated_at: 2026-12-14T13:26:54.075993+00:00
=======
generated_at: 2026-12-19T06:24:20.816448+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-touch-friendly-size.ts

## Purpose
<<<<<<< HEAD
Centralizes touch-target sizing for Vuetify components. Row-action buttons default to `small` (28px) for desktop density, which is below the 44px a finger needs. These composables switch to a 44px size wherever a tap replaces a mouse click.

## Key elements
- `TOUCH_TARGET_PX` (44): the smallest comfortable tap target, per WCAG 2.5.5 AAA. The file notes the AA floor is 24px (2.5.8).
- `useIsTouch()`: returns a `ComputedRef<boolean>` that is true when Vuetify's `mobile` display flag (viewport below `sm`) is true or the `(pointer: coarse)` media query matches.
- `useTouchFriendlySize()`: returns `'large'` on touch and `'small'` otherwise. It is meant for `:size` on a row-action `v-btn`.
- `useTouchTarget()`: returns `TOUCH_TARGET_PX` on touch and `undefined` otherwise. It is meant for `:min-height` and `:min-width` on components where a larger `size` would change the look.
- `useTouchChipSize()`: returns `'x-large'` on touch and `'small'` otherwise. It is meant for `:size` on a clickable `v-chip`, which has no `min-height` prop.

## Relationships
- The dependency graph lists no neighbors for this file.
- In the code, it uses `useDisplay` from `vuetify` for the `mobile` flag, and a `useMediaQuery` composable (imported from `use-media-query.ts` in the same composables directory) for the `(pointer: coarse)` query.

## Notes
- Both inputs are needed. Width catches phones. The coarse pointer catches touch tablets and touch laptops wider than `sm`.
- All results are computed refs, so they react to viewport and pointer changes.
- `useTouchTarget()` returns `undefined` on non-touch, so Vuetify's own sizing applies.
=======
Centralizes touch-target sizing for the UI. Row-action buttons default to Vuetify's `small` size (28px) for desktop density, which is below the 44px a finger needs. These composables switch to larger sizes wherever a tap replaces a mouse click.

## Key elements
- `TOUCH_TARGET_PX` (44): the smallest comfortable tap target. It is WCAG 2.5.5's AAA target. The AA floor is 24px (2.5.8).
- `useIsTouch()`: returns a `ComputedRef<boolean>` that is true when Vuetify's `mobile` display flag is set (viewport below `sm`) or the `(pointer: coarse)` media query matches.
- `useTouchFriendlySize()`: returns `'large'` (44px) on touch and `'small'` otherwise. Bind it to `:size` on a row-action `v-btn`.
- `useTouchTarget()`: returns `TOUCH_TARGET_PX` on touch and `undefined` otherwise, which leaves Vuetify's own size in place. Bind it to `:min-height` and `:min-width` for components where a larger `size` would change the look (a wider `large`).
- `useTouchChipSize()`: returns `'x-large'` (44px) on touch and `'small'` otherwise. Bind it to `:size` on a clickable `v-chip`.

## Relationships
- Uses `useDisplay` from `vuetify` for the `mobile` flag.
- Imports a `useMediaQuery` composable from `@/ui/composables/use-media-query.ts` for the `(pointer: coarse)` query. It is not a listed graph neighbor.
- No graph neighbors are listed, so no other files are known to consume this one.

## Notes
- Both inputs are needed. Width catches phones, and the coarse pointer catches touch tablets and touch laptops above that width.
- A chip has no `min-height` prop, so `useTouchChipSize` changes `size`. Buttons can use either `size` or `min-*`.
- All composables are reactive to viewport and pointer changes. Each calls `useIsTouch()`, so each call sets up its own media-query listener.
>>>>>>> core
