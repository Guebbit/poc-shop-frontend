---
source: src/ui/molecules/CopyButton.vue
source_sha256: 51c7cad717417e246f7c782737d00ef47212f1bb5cb49284d6f70a700cb00de0
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:27:43.291142+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/CopyButton.vue

## Purpose
An icon-only button that copies a given text to the clipboard and toasts the outcome (success or failure). The copy icon is built into the button, so callers cannot ship one without a glyph. It is a single-root component, so `data-test` falls through to the `v-btn`.

## Key elements
- **Props** (all required strings):
  - `text`: the text written to the clipboard.
  - `label`: the button's accessible name (`aria-label`). It should say what is copied.
  - `failureKey`: the locale key of the toast shown when the copy fails. It should be worded for what was copied.
- **`copy`**: the result of `useCopyToClipboard(failureKey)`. The button calls it as `copy(text)` on click.
- **`size`**: from `useTouchFriendlySize()`. The button is large under a finger and small under a mouse.
- **Template**: a `v-btn` with `icon` and `variant="text"`, containing a lucide `Copy` icon at size 14 with `aria-hidden="true"`.

## Relationships
- The dependency graph lists no neighboring files, so this page records no file-level interactions.
- Externally, it renders Vuetify's `v-btn` as its root and uses the `Copy` icon from `lucide-vue-next`.

## Notes
- `failureKey` is read once at setup, not reactively. The `vue/no-setup-props-reactivity-loss` ESLint rule is disabled on that line because the key is meant to be fixed per call site. Changing it after mount has no effect.
- `text` is read at click time, so it stays current.
