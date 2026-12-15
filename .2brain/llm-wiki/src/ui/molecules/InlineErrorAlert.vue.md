---
source: src/ui/molecules/InlineErrorAlert.vue
source_sha256: 3eedf94e69bfcf100e5e31c57b03a095b7f51f80218193a31dc3ca5b02e17344
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:28:12.053209+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/InlineErrorAlert.vue

## Purpose
A small molecule that renders a blocked workflow's error inline as a Vuetify `<v-alert>` with `role="alert"`, so assistive tech announces it as soon as it appears. It exists instead of a toast because a screen reader has usually moved past the toast queue by the time someone returns to the form. It pairs with `useBlockingError`. The file's docs say which failures belong inline and which belong in a toast, and they point to a request-flow doc for that.

## Key elements
- **`message?: string`** prop: the text to show. While it is `undefined` (or otherwise falsy), nothing renders, because the template uses `v-if="message"`. Callers bind it directly to `useBlockingError().message` and don't add their own `v-if`.
- **`type?: 'error' | 'warning'`** prop: defaults to `'error'`. Use `'warning'` for an expected absence, such as a lookup that matched nothing. Use `'error'` for an actual failure. Callers bind it directly to `useBlockingError().type`.
- **Template**: a single `<v-alert>` with `density="compact"`, `role="alert"`, and `:text="message"`.

## Relationships
No graph neighbors, and the file has no imports. Its docs refer to the `useBlockingError` composable, whose `message` and `type` values are meant to be bound to its props.

## Notes
- There is deliberately no `testId` prop. The component has one root element, so a caller's `data-test` attribute falls through to `<v-alert>`. Use `<InlineErrorAlert data-test="…" />` directly, as with other single-root molecules in this kit.
- Because the alert is hidden when `message` is empty, it is only inserted into the DOM when an error exists. The `role="alert"` announcement depends on this.
