---
source: src/ui/dialog.ts
source_sha256: e71090a3d7b0e3e165cea581e8c3f035ec8139f61837b5b4ed5ee4f9c83cf203
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:56:39.888828+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/dialog.ts

## Purpose
A Pinia store that provides an async, queued replacement for `globalThis.confirm()`. Callers push a question and await a boolean promise. The store holds only the queue and the promises. It doesn't import Vuetify or render anything, so it can be tested in jsdom without a component tree. Rendering is done by a separate host component, `DialogHost`, which the layout mounts once.

## Key elements
- **`DialogRequest`** (exported interface): the copy and styling for one question.
  - `message` is required.
  - `title`, `confirmLabel`, `cancelLabel`, `color` (`'primary' | 'error' | 'warning'`) and `link` (`{ to, label, note }`, opened in a new tab) are optional.
  - All strings must arrive already translated, and `link.to` must already be localized.
- **`DialogEntry`** (internal): a `DialogRequest` plus a monotonically increasing `id` and the `resolve` callback of the caller's promise.
- **`useDialogStore`** (exported Pinia store, id `'dialog'`):
  - `queue`: a ref holding the pending entries, oldest first. The host renders the first one.
  - `confirm(request)`: queues the request and returns a `Promise<boolean>`. It resolves `true` on accept and `false` on decline, close or Escape. It never rejects.
  - `answer(answer)`: shifts the head of the queue and resolves it. The host calls it once per click.
  - `declineAll()`: resolves every pending entry with `false` and empties the queue. It is meant for when the person has left while questions were open.

## Relationships
The graph lists no neighbors. Imports are limited to `vue` (`ref`), `vue-router` (the `RouteLocationRaw` type) and `pinia` (`defineStore`). The file's doc comments name `DialogHost` as the consumer that renders `queue[0]` and calls `answer`/`declineAll`.

## Notes
- Questions queue instead of replacing each other. Two simultaneous callers each get their own answer, in order.
- For a `color: 'error'` confirmation about one row in a list (delete, revoke, remove), `message` must name that row, for example `t('…-page.confirm-delete', { name: item.title })`. A bare "delete this item?" is not acceptable. Bulk actions and self-only actions, such as deleting your own account, are the exceptions.
- The store has no translation dictionary. Callers translate before calling `confirm`. The host supplies generic fallback labels when `confirmLabel` or `cancelLabel` is omitted.
- `answer` on an empty queue does nothing, because it uses optional chaining on the shifted entry.
