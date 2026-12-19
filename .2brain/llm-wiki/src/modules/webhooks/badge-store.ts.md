---
source: src/modules/webhooks/badge-store.ts
source_sha256: 007a10c77b649ee88a576485c1bd37d55e5597f170a04a2df84a10379e38fb7e
context_sha256: e0c23b83b889baac65ba0bd576c820f578d8756989668afcd363599985ae532c
<<<<<<< HEAD
generated_at: 2026-12-14T13:12:13.384905+00:00
=======
generated_at: 2026-12-19T06:23:12.135655+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/badge-store.ts

## Purpose
<<<<<<< HEAD
A small Pinia store that holds only the count shown on the webhooks nav badge: the number of subscriptions the failure guard auto-disabled. It is kept separate from `store.ts` because the badge accessor runs in the shell's entry chunk. The CRUD store pulls in the generated schemas and must stay in the webhooks route chunk.

## Key elements
- `useWebhooksBadgeStore`: Pinia store with id `webhooks-badge`, defined with the setup-style API.
- `autoDisabledTotal`: a `ref<number>()`. It is `undefined` until the count is read, and after sign-out (per the doc comment).
- `loadAutoDisabledTotal(forced = false)`: returns a `Promise<void>`. It calls `listWebhookSubscriptions({ pageSize: 1, autoDisabled: true }, asPassive())` through the toolkit's `fetchAny`. It then stores `page.meta.totalItems` in `autoDisabledTotal`, if a page came back.
  - The query key is `['auto-disabled-total', viewerId ?? 'guest']`.
  - `staleTime` is `BADGE_FRESH_MS`.
  - `forced` skips the freshness window.

## Relationships
- The graph neighbors `src/modules/webhooks/composables/use-auto-disabled-badge.ts` and `src/modules/webhooks/index.ts` are linked to this file in the dependency graph. The file content doesn't show how they use this store.
- Beyond those neighbors, the file depends on the session store, the shared query client, the passive-request helper, `BADGE_FRESH_MS`, `useStructureRestApi` from `@guebbit/vue-toolkit` (only `fetchAny` is used, with `resourceKey: 'webhooks-badge'`), `listWebhookSubscriptions` from `@api`, and the `WebhookSubscription` type from `@types`.

## Notes
- It requests one row (`pageSize: 1`) because only `meta.totalItems` is read.
- The count is not a record, so the store uses `fetchAny` rather than the toolkit's record-oriented slice. The `WebhookSubscription` type parameter is only there to satisfy the generic.
- Keep this file free of imports from `store.ts` or the generated schemas, or the chunk split described in the module comment is lost.
=======
A small Pinia store that holds only the count shown on the webhooks nav badge: how many webhook subscriptions the failure guard has auto-disabled. It is separate from the CRUD store in `store.ts` so the shell's entry chunk, which runs the badge accessor, doesn't pull in the generated schemas. Those schemas must stay in the webhooks route chunk.

## Key elements
- **`useWebhooksBadgeStore`**: Pinia store with the id `'webhooks-badge'`, defined with the setup syntax.
- **`autoDisabledTotal`**: a `ref<number>()`. It is `undefined` until the count is read, and after sign-out.
- **`loadAutoDisabledTotal(forced = false)`**: fetches the count and returns a `Promise<void>`.
  - It calls `listWebhookSubscriptions({ pageSize: 1, autoDisabled: true }, asPassive())`. One row is enough because only `meta.totalItems` is read.
  - The request goes through `fetchAny` from `useStructureRestApi`, with the shared `queryClient` and `resourceKey: 'webhooks-badge'`.
  - The cache key is `['auto-disabled-total', viewerId ?? 'guest']`, taken from `useSessionStore().viewer?.id`.
  - `staleTime` is `BADGE_FRESH_MS`. Passing `forced = true` skips the freshness window.
  - If a page comes back, `autoDisabledTotal` is set to `page.meta.totalItems`.

## Relationships
- Neighbors `src/modules/webhooks/composables/use-auto-disabled-badge.ts` and `src/modules/webhooks/index.ts` are in the dependency graph with this file. The file content does not show how they use it.

## Notes
- Requests are marked passive (`asPassive()`) because the app triggers them, not the person.
- `fetchAny` is used because the count is not a record. The `WebhookSubscription` generic on the REST slice is only there to satisfy the toolkit.
- The cache key includes the viewer id, or `'guest'` when there is no viewer, so cached counts are not shared across users.
- The comment says the count resets to `undefined` after sign-out, but nothing in this file does that reset.
>>>>>>> core
