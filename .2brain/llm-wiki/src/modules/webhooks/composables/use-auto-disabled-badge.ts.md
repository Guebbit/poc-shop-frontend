---
source: src/modules/webhooks/composables/use-auto-disabled-badge.ts
<<<<<<< HEAD
generated_at: 2026-12-14T13:13:00.399462+00:00
=======
source_sha256: 96fb8191785985a1e98cf407d60edf1cc342de5ca81537ec63363d14512a21df
context_sha256: c48f6fa4cb6ddb18b6a03b7bb743636610c24aaae544786115e8690145c2af8c
generated_at: 2026-12-19T06:23:22.511701+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/composables/use-auto-disabled-badge.ts

## Purpose
<<<<<<< HEAD
Provides the count shown on the webhooks nav entry: the number of webhook subscriptions that the failure guard has automatically disabled. Only a person can re-enable them, so the badge flags work that needs attention. The count comes from the subscriptions list's own total and is shown only to users who may read subscriptions.

## Key elements
- `useAutoDisabledBadge()`: the only export. It returns a `Ref<number | undefined>`, which is `undefined` while there is nothing to show. Call it once, from the nav entry's `badge` accessor.
  - Pulls `autoDisabledTotal` out of `useWebhooksBadgeStore()` with `storeToRefs` and returns it.
  - Calls the shared `useBadgeRefresh` with three options:
    - `readerId`: a computed value. It is the session viewer's `id` if `session.can('read', 'WebhookSubscription')` is true, and `undefined` otherwise.
    - `read(forced)`: delegates to `store.loadAutoDisabledTotal(forced)`.
    - `clear()`: sets `autoDisabledTotal.value` to `undefined`.

## Relationships
- `badge-store.ts` (imported as `../badge-store`): supplies `useWebhooksBadgeStore`, which holds `autoDisabledTotal` and the `loadAutoDisabledTotal` loader. This composable only reads and resets that state.
- `module.ts` and `index.ts` (webhooks module): these are listed as graph neighbors. This file does not import them, and the doc comment says it is meant to be called from the nav entry's `badge` accessor.

## Notes
- The permission check uses `useSessionStore` (from `@/infrastructure/session.ts`), and the refresh behavior comes from the shared `useBadgeRefresh` (from `@/kernel/use-badge-refresh.ts`). Neither's internals are visible here.
- The badge is tied to the viewer's read permission. When `readerId` is `undefined`, the user can't read subscriptions or there is no viewer. The composable doesn't show how `useBadgeRefresh` reacts to that, but `clear` is the hook for resetting the count.
- `forced` is passed straight through to the store loader. This file doesn't say what forcing does.
=======
Provides the count shown on the webhooks nav entry's badge. The count is the number of webhook subscriptions the failure guard has automatically disabled, which only a person can re-enable. The composable reads the total from the subscriptions list's own total. It only does this for a viewer who is allowed to read subscriptions, and it refreshes on the shared badge triggers.

## Key elements
- `useAutoDisabledBadge(): Ref<number | undefined>` is the only export. Call it once, from the nav entry's `badge` accessor. It returns a ref holding the number to display, or `undefined` while there is nothing to show.
  - It gets the store with `useWebhooksBadgeStore()` and takes `autoDisabledTotal` from it via `storeToRefs`.
  - It registers `useBadgeRefresh` (imported from `src/kernel/use-badge-refresh.ts`) with three parts:
    - `readerId` is a computed value. It is `session.viewer?.id` when `session.can('read', 'WebhookSubscription')` is true, and `undefined` otherwise.
    - `read(forced)` calls `store.loadAutoDisabledTotal(forced)`.
    - `clear()` sets `autoDisabledTotal.value` to `undefined`.

## Relationships
- `badge-store.ts` supplies `useWebhooksBadgeStore`. The store holds `autoDisabledTotal` and the `loadAutoDisabledTotal` loader that this composable wires up and returns.
- `module.ts` and `index.ts` are graph neighbors. Nothing in this file imports them. Per the doc comment, the nav entry's `badge` accessor is the intended caller.

## Notes
- The session store (`useSessionStore`) and `useBadgeRefresh` are imported from outside the webhooks module. The session store provides the permission check and the viewer id. `useBadgeRefresh` owns the refresh triggers and decides when `read` and `clear` run.
- Permission gating happens through `readerId`. A viewer who cannot read `WebhookSubscription` gets `undefined`. What `useBadgeRefresh` does with that value is defined elsewhere, so this file doesn't show whether it triggers `clear`.
- The returned ref is the store's own state ref, not a copy. `clear` writes to it directly.
>>>>>>> core
