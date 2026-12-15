---
source: src/app/components/AppNavPinnedButton.vue
source_sha256: 8d595f7d83acfd2a6e058a55059bdb9a18dbe5c6e6260adc1fed8d8751d53250
context_sha256: e05a3bb2167a38694cb5f7b301fdc18a08c8c99381fca213251da103abcf95ac
generated_at: 2026-12-14T09:50:30.766534+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppNavPinnedButton.vue

## Purpose
Renders a `pinned` navigation entry in the app bar: an icon with an optional count badge, plus optional short live detail text (e.g. a cart total) that is hidden below the `sm` breakpoint. A single accessible name combines label, badge label and detail, so screen-reader users get the same information at every width.

## Key elements
- **Props**: `label` (tooltip text and start of the accessible name), `icon` (a lucide component), `to` (locale-prefixed route), and optional `badge` (count; zero or absent renders no badge), `badgeLabel` (accessible name for the badge, e.g. "3 items") and `detail` (text beside the icon, e.g. a formatted total).
- **`defineOptions({ inheritAttrs: false })`**: non-prop attributes (e.g. `data-test`) are applied to the button, not the wrapping tooltip.
- **`buttonProps(tooltipProps)`**: uses `mergeProps` to combine the parent's attrs, the tooltip's activator props, and explicit `onFocus`/`onBlur` handlers. Same-named listeners are chained rather than replaced.
- **`accessibleName()`**: builds the `aria-label` as `label: badgeLabel, detail`, skipping empty parts (e.g. "Cart: 3 items, €59.97").
- **Template**: `v-tooltip` (bottom, `open-on-hover` only when `canHover`, `open-on-focus` disabled) wraps a `v-badge` that wraps a `v-btn` with `variant="text"`, linked via `:to`. The icon is 20px and `aria-hidden`. The detail `<span>` is `aria-hidden` and has `data-test="nav-detail"`.
- **`touchTarget`**: from `useTouchTarget()`, used as the button's `min-height` and `min-width` (44px on touch, otherwise Vuetify's default size).

## Relationships
- `src/app/components/use-focus-tooltip.ts`: `useFocusTooltip()` supplies `tooltipOpen` (bound with `v-model` on the tooltip), `canHover`, `openTooltipOnRealFocus` and `closeTooltip`. These handlers drive the tooltip's focus behaviour in place of Vuetify's built-in `open-on-focus`.

## Notes
- The badge wraps the button on purpose. Nested inside a `v-btn`, the count does not show. It is anchored `top start` so it sits over the icon, not the detail text, as in `AppNavIconButton`.
- `data-test="nav-badge"` is set only while a badge is shown, so tests can assert that no badge is present.
- The detail and the badge are excluded from the visible accessible tree and folded into the button's `aria-label`, so the name does not depend on what is visible at the current width.
