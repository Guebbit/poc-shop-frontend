---
source: src/modules/webhooks/composables/use-auto-disabled-badge.ts
generated_at: 2026-12-14T13:13:00.399462+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/composables/use-auto-disabled-badge.ts

## Purpose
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
