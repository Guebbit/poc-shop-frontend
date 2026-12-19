---
source: src/modules/webhooks/composables/use-auto-disabled-badge.ts
generated_at: 2026-12-19T11:54:12.461041+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/composables/use-auto-disabled-badge.ts

## Purpose
Provides the count shown on the webhooks nav entry's badge: the number of webhook subscriptions that the failure guard automatically disabled and that only a person can re-enable. The count comes from the subscriptions list's own total. It is only loaded for a viewer who is allowed to read subscriptions, and it refreshes on the shared badge triggers.

## Key elements
- `useAutoDisabledBadge()` is the only export. It returns a `Ref<number | undefined>`. The value is the number to display, or `undefined` when there is nothing to show. It is meant to be called once, from the nav entry's `badge` accessor.
  - It takes `autoDisabledTotal` from the webhooks badge store as a ref, using `storeToRefs`.
  - It registers `useBadgeRefresh` with these options:
    - `readerId` is a computed value. It is the session viewer's `id` if `session.can('read', 'WebhookSubscription')` is true, and `undefined` otherwise.
    - `read(forced)` calls `store.loadAutoDisabledTotal(forced)`.
    - `clear()` resets `autoDisabledTotal` to `undefined`.

## Relationships
- `badge-store.ts` (imported as `../badge-store`): supplies `useWebhooksBadgeStore`. That store holds `autoDisabledTotal` and the `loadAutoDisabledTotal` loader, and this composable reads and clears both.
- `module.ts` and `index.ts` (webhooks module): the module's nav entry is the intended caller, through its `badge` accessor. I can't see these files, so I haven't described how they call it.

## Notes
- `readerId` is `undefined` when the viewer lacks read permission or no viewer is present. This is the signal passed to `useBadgeRefresh`. What it does with the signal is defined in `src/kernel/use-badge-refresh.ts`, which I haven't seen.
- The permission check and viewer identity come from `useSessionStore` (`@/infrastructure/session.ts`), and the shared refresh and clear behavior comes from `useBadgeRefresh`. This file only passes the reader id, the read function and the clear function.
- The returned ref is the store's own state ref, not a copy, so `clear()` mutates the store state directly.
