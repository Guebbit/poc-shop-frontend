---
source: src/app/components/AppNavIconButton.vue
source_sha256: a6b8b41e18323813edb626f74358ccccbc15a203e2126b72de31632ac6a11563
context_sha256: e05a3bb2167a38694cb5f7b301fdc18a08c8c99381fca213251da103abcf95ac
generated_at: 2026-12-14T09:50:02.893829+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppNavIconButton.vue

## Purpose
An icon-only navigation button (or link) that still has an accessible name. The label is used both as the tooltip text and as `aria-label`, so sighted users who don't recognise the glyph and screen-reader or voice-control users get the same string (WCAG 2.5.3). It is designed so a parent can use it as a `v-menu` activator.

## Key elements
- **Props**
  - `label` and `icon` are required. `label` is the tooltip text and accessible name. `icon` is a lucide component.
  - `to` is optional. When set, the button renders as a link.
  - `badge` and `badgeLabel` add a count on the icon. A zero or absent `badge` shows nothing. `badgeLabel` is the badge's accessible name, e.g. "3 items".
  - `description` is extra text appended to the accessible name only, as `label: description`, e.g. the signed-in email.
  - `avatar`, `avatarUrl` and `avatarThumbnailUrl` render the visitor's picture instead of the icon. `avatar` is meant for the account button only.
- **`defineOptions({ inheritAttrs: false })`** with `useAttrs()` sends non-prop attributes to the `<v-btn>` instead of the root element.
- **`buttonProps(tooltipProps)`** uses `mergeProps` to combine the parent's attrs, the tooltip's activator props, and the explicit `onFocus`/`onBlur` handlers. Same-named listeners are chained, not replaced.
- **`accessibleName()`** returns the label alone, or `label: description` when a description is given.
- **Template**: `<v-tooltip>` wraps a `<v-badge>`, which wraps a `<v-btn icon variant="text">`. The button contains either a `LazyImage` (when `avatar` is set; 28×28, `rounded-full`, `alt=""`) or the `icon` component at size 20 with `aria-hidden="true"`.

## Relationships
- `use-focus-tooltip.ts`: `useFocusTooltip()` supplies `tooltipOpen` (bound with `v-model` on the tooltip), `canHover` (bound to `:open-on-hover`), and the `openTooltipOnRealFocus` and `closeTooltip` handlers. The handlers are merged into the button as `onFocus`/`onBlur`. The tooltip's `:open-on-focus` is set to `false`, so focus-driven opening goes through these handlers instead.

## Notes
- The tooltip itself also gets `aria-label`. Vuetify mounts the `role="tooltip"` container before its text is shown, and an unnamed tooltip fails axe.
- The badge is toggled with `:model-value` rather than `v-if`, so the button element stays the same. Focus and tooltip state therefore survive the count changing to or from zero.
- `data-test="nav-badge"` is set only while a badge is shown, so "no badge" can be tested.
- The avatar uses `alt=""` because the button already carries the full name. Passing `avatar` with no URL is intentional and shows the shared missing-image placeholder.
- The tooltip text is `label` only. `description` appears in `aria-label` but not in the tooltip.
