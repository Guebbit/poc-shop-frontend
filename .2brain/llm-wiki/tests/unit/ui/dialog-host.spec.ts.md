---
source: tests/unit/ui/dialog-host.spec.ts
generated_at: 2026-12-14T15:08:28.641467+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/dialog-host.spec.ts

## Purpose
Vitest unit spec for the `DialogHost` organism. It verifies that a confirm request carrying a link and note renders them under the question, outside the text the dialog is described by (`aria-describedby`), and that a request without a link renders neither.

## Key elements
- `router`: a memory-history Vue Router with a single `Audit` route at `/audit`, so the link's route name resolves to an href.
- `ask(link?)`: helper that creates a fresh Pinia, mounts `DialogHost` (attached to `document.body`, with the vuetify, i18n and router plugins), queues one `confirm` via `useDialogStore()` with message `'Revoke CI key?'` and color `'error'` (plus `link` if given), and returns `flushPromises()`. The confirm promise is deliberately never resolved (`void` with an eslint-disable comment).
- `beforeEach`: empties `document.body` and awaits `loadLocale('en')`.
- `describe('DialogHost link')` with two tests:
  - **Link present:** the `[data-test=app-dialog-link]` element has `href` `/audit?audit-credential=sk_a1b2c3d4`, `target="_blank"`, `rel="noopener"` and text `Recorded actions`. The `[data-test=app-dialog-link-note]` element holds `An empty list proves nothing.`. The element referenced by the dialog's `aria-describedby` contains the question text but neither contains the link nor includes the note text.
  - **No link:** `[data-test=app-dialog-message]` exists, while the link and note elements are absent.

## Relationships
- The dependency graph lists no neighbors for this file, so it has no graph-tracked interactions.
- It imports `@/ui/organisms/DialogHost.vue` (component under test), `useDialogStore` from `@/ui/dialog.ts`, `i18n` and `loadLocale` from `@/i18n`, and the Vuetify plugin from `@/ui/vuetify`. These are import references only, not graph neighbors.

## Notes
- The dialog teleports to `document.body`, so assertions query `document.body` rather than the wrapper.
- Tests rely on `data-test` attributes: `app-dialog`, `app-dialog-message`, `app-dialog-link`, `app-dialog-link-note`.
- Each `ask` call mounts without unmounting. Isolation comes from `beforeEach` clearing the body and `ask` creating a new Pinia.
