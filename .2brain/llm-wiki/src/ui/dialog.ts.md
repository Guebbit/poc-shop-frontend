---
source: src/ui/dialog.ts
source_sha256: e71090a3d7b0e3e165cea581e8c3f035ec8139f61837b5b4ed5ee4f9c83cf203
context_sha256: c923c67573202692583899941e4bb95847ff5b122579f7ba0aea23a566b24357
generated_at: 2026-12-14T13:27:12.454819+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/dialog.ts

## Purpose
A Pinia store (`useDialogStore`) that replaces the synchronous `globalThis.confirm()` with an async, themeable, queued confirmation. Callers push a request and await a boolean. The store holds only the queue and the promises. It has no Vuetify import and no rendering knowledge, so it can be tested in jsdom without a component tree.

## Key elements
- **`DialogRequest`** (exported interface): the question's content.
  - `message` is required.
  - `title`, `confirmLabel`, `cancelLabel`, `color` (`'primary' | 'error' | 'warning'`) and `link` (`{ to, label, note }`) are optional.
  - All strings must arrive already translated, because the store has no dictionary.
  - The `link` opens in a new tab so the question stays open. Its route must already be localized.
- **`DialogEntry`** (internal): a `DialogRequest` plus a monotonically increasing `id` and the promise's `resolve` function.
- **`useDialogStore`**: the store, with these members:
  - `queue`: a ref of pending entries, oldest first.
  - `confirm(request)`: pushes an entry and returns `Promise<boolean>`. It resolves `true` on accept and `false` on decline, close or Escape. It never rejects.
  - `answer(answer)`: shifts the head of the queue and resolves it. The host calls it once per click.
  - `declineAll()`: resolves every pending entry `false` and empties the queue. It is meant for when the person left while a dialog was open.

## Relationships
- **`src/ui/organisms/DialogHost.vue`**: the renderer. It is mounted once by the layout, shows the head of `queue`, and calls `answer`. It supplies fallback button labels when `confirmLabel` or `cancelLabel` is omitted.
- **`src/ui/composables/use-leave-guard.ts`**: a navigation-guard consumer of this store, per the "navigation guard" use case in the doc comment. The file content does not show the exact call pattern.
- **`docs/reference/src-ui.md`**: reference documentation for the UI layer.

## Notes
- Requests queue rather than replace. Concurrent askers, such as a row delete racing a navigation guard, each get their answer in order, and neither resolves on the other's click.
- For a `color: 'error'` confirm about a single list row (delete, revoke, removal), `message` must name that row, for example `t('…-page.confirm-delete', { name: item.title })`. Bulk or self-only actions are the exception.
- Callers migrating from `confirm()` can use `.then((accepted) => { if (!accepted) return; ... })`.
- `answer` resolves whatever is at the front of the queue. It does nothing on an empty queue.
