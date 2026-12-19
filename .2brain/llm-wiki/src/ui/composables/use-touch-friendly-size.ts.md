---
source: src/ui/composables/use-touch-friendly-size.ts
source_sha256: a6ac96e76b1f22d6989fa65b554d78af98c282c3cd900633d661fd7862a59cba
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:56:19.773982+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-touch-friendly-size.ts

## Purpose
Centralizes touch-target sizing for the UI. Row-action buttons default to Vuetify's `small` size (28px) for desktop density, but a finger needs about 44px, so these composables switch to larger sizes where a tap replaces a mouse click. "Touch" is detected from two inputs because neither is enough alone: viewport width (Vuetify's `mobile`, below `sm`) catches phones, and the `(pointer: coarse)` media query catches touch tablets and laptops wider than that.

## Key elements
- `TOUCH_TARGET_PX` (`44`): the smallest comfortable tap target in px. It is WCAG 2.5.5's AAA target. The AA floor is 24px (2.5.8).
- `useIsTouch()`: returns a `ComputedRef<boolean>`. It is true when Vuetify's `useDisplay().mobile` is true or the `(pointer: coarse)` media query matches. It is reactive to both.
- `useTouchFriendlySize()`: returns `'large'` (44px) on touch and `'small'` otherwise. Bind it to `:size` on a row-action `v-btn`.
- `useTouchTarget()`: returns `TOUCH_TARGET_PX` on touch and `undefined` otherwise, which leaves Vuetify's own size in place. Bind it to `:min-height` and `:min-width` for components where a larger `size` would change the look (a wider `large`).
- `useTouchChipSize()`: returns `'x-large'` (44px) on touch and `'small'` otherwise. Bind it to `:size` on a clickable `v-chip`.

## Relationships
- The dependency graph lists no neighbors for this file.
- Its only external dependencies are `useDisplay` from `vuetify` (the width-based `mobile` flag) and a `useMediaQuery` composable (the pointer check).
- Within the file, all the other composables build on `useIsTouch()`.

## Notes
- A chip has no `min-height` prop, so `useTouchChipSize` uses the `size` prop, which is the only way to reach a tap target on a chip.
- `useTouchTarget` returns `undefined` rather than a number when not on touch, so the bound props are left unset on desktop.
- Each composable calls `useIsTouch()` itself. They are meant to be called during component setup, since `useDisplay` and `useMediaQuery` are called inside them.
