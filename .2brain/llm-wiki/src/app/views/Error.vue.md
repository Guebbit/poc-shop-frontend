---
source: src/app/views/Error.vue
source_sha256: eafc6e2021a392da35362ca81a1855367acc338180db6c77a08e8a637653727a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:54:36.705124+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/views/Error.vue

## Purpose
Generic error page view. It shows the status and message the router redirected with, and offers a button back to the Home route. The message is only displayed when it is a known i18n key. Anything else is replaced by a generic "something went wrong" message.

## Key elements
- **Named script block** (`name: 'ErrorPage'`): gives the SFC a stable name for devtools and `<KeepAlive>`. It sits in a separate `<script>` because `<script setup>` cannot declare a name.
- **Props** (`status?: string`, `message?: string`): supplied by the route. `message` defaults to `''`.
- **`normalizedMessage`** (computed): returns `t(message)` if `isKnownErrorMessage(message)` is true. Otherwise it returns `t(GENERIC_ERROR_KEY)`. Raw text is never rendered.
- **Template**:
  - `PageHeader` with an `<h1>` of `t('error-page.page-title')` followed by `status`.
  - A Vuetify `v-empty-state` titled with `normalizedMessage`, using a `SearchX` icon from `lucide-vue-next` as media.
  - A primary `v-btn` linking to `routerLinkI18n({ name: 'Home' })`, labelled `t('navigation.label-home')` and capitalized with the `capitalize` class.

## Relationships
This file has no tracked dependency-graph neighbors. It uses `vue-i18n` (`useI18n().t`) to translate the title, message and button label.

## Notes
- The `isKnownErrorMessage` check duplicates the router's normalization on purpose. It guards against a hand-typed URL passing arbitrary `message` text.
- The `capitalize` class is needed because the dictionary's `navigation.label-home` string is lowercase.
