---
source: src/modules/webhooks/badge-store.ts
source_sha256: 007a10c77b649ee88a576485c1bd37d55e5597f170a04a2df84a10379e38fb7e
context_sha256: e0c23b83b889baac65ba0bd576c820f578d8756989668afcd363599985ae532c
generated_at: 2026-12-19T11:54:01.589832+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/badge-store.ts

## Purpose
A small Pinia store that holds only the count of auto-disabled webhook subscriptions, which the staff nav badge shows. It is separate from the CRUD store in `store.ts` because the badge accessor runs in the shell's entry chunk. The CRUD store pulls in the generated schemas and must stay in the webhooks route chunk.

## Key elements
- `useWebhooksBadgeStore`: Pinia store with id `webhooks-badge`, defined with the setup-store syntax.
- `autoDisabledTotal`: a `ref<number>()`. It is `undefined` until the count is read, and the doc comment says it is also `undefined` after sign-out.
- `loadAutoDisabledTotal(forced = false)`: fetches the count and returns a `Promise<void>`.
  - It calls `listWebhookSubscriptions({ pageSize: 1, autoDisabled: true }, asPassive())` through the toolkit's `fetchAny`. One row is enough because only `meta.totalItems` is read.
  - The query key is `['auto-disabled-total', viewer id or 'guest']`, with `staleTime: BADGE_FRESH_MS`. `forced` skips the freshness window.
  - If a page comes back, it stores `page.meta.totalItems` in `autoDisabledTotal`.
- The store uses `useStructureRestApi` with `resourceKey: 'webhooks-badge'` and the shared `queryClient`. Only `fetchAny` is used, because the count is not a record.

## Relationships
- `src/modules/webhooks/composables/use-auto-disabled-badge.ts` and `src/modules/webhooks/index.ts` are the graph neighbors of this file. The content shown does not say how they use it.
- The file also depends on shared infrastructure (session store, query client, passive request helper, badge freshness constant, `@api` and `@types`). None of these are graph neighbors, so they are not described here.

## Notes
- The request is passive (`asPassive()`): the app triggers it, not the user.
- Including the viewer id (or `'guest'`) in the query key keeps cached counts separate per viewer.
- Nothing in this file resets `autoDisabledTotal` on sign-out. The comment only states that it is `undefined` after sign-out.
