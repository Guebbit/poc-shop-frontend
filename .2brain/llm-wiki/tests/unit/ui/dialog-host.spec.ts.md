---
source: tests/unit/ui/dialog-host.spec.ts
generated_at: 2026-12-19T12:31:40.501167+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/dialog-host.spec.ts

## Purpose
Vitest unit spec for the `DialogHost` organism (`src/ui/organisms/DialogHost.vue`, imported as `@/ui/organisms/DialogHost.vue`). It checks that a confirm request's optional link and note are rendered under the question but outside the element the dialog's `aria-describedby` points to, and that a request without a link renders neither.

## Key elements
- `router`: a memory-history Vue Router with a single `/audit` route named `Audit`. It lets the link's `to` resolve to an href.
- `ask(link?)`: a helper that does four things.
  - Creates a fresh Pinia and mounts `DialogHost` with the Vuetify, i18n and router plugins, attached to `document.body` because the dialog teleports there.
  - Queues one `confirm` through `useDialogStore()` with the message `'Revoke CI key?'` and color `'error'`, adding `link` if one is given.
  - Never answers the confirm. The floating promise is deliberately voided, with an eslint-disable comment.
  - Returns `flushPromises()`.
- `beforeEach`: clears `document.body` and awaits `loadLocale('en')`.
- `describe('DialogHost link')` has two tests:
  - **With a link:**
    - The `[data-test=app-dialog-link]` element has `href` `/audit?audit-credential=sk_a1b2c3d4`, `target="_blank"`, `rel="noopener"` and the text "Recorded actions".
    - `[data-test=app-dialog-link-note]` contains the note text.
    - The element referenced by the dialog's `aria-describedby` contains the question text. It does not contain the link or the note text.
  - **Without a link:** `app-dialog-message` is present, while `app-dialog-link` and `app-dialog-link-note` are absent.

## Relationships
The listed graph neighbors are empty, so no dependency-graph interactions are recorded. From its imports, the spec uses the following modules:
- The `DialogHost` component under test.
- `useDialogStore`, which enqueues the confirm request.
- `i18n` and `loadLocale` from `@/i18n`.
- The Vuetify instance from `@/ui/vuetify`.

## Notes
- Assertions query `document.body` through `data-test` attributes instead of the wrapper, because the dialog is teleported.
- The dialog is never resolved. Each test only inspects the rendered state after `flushPromises()`.
- The `aria-describedby` check is an accessibility guard: the link and note must stay outside the text that screen readers use as the dialog description.
