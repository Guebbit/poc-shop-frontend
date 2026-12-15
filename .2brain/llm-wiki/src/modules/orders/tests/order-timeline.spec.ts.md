---
source: src/modules/orders/tests/order-timeline.spec.ts
generated_at: 2026-12-14T11:59:38.256247+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/order-timeline.spec.ts

## Purpose
Vitest unit spec for the `OrderTimeline` component in isolation. It checks what the component renders for staff and for buyers, and that it re-reads the history when the order changes. The store's `fetchTimeline` is stubbed, because that call is covered in `store.spec.ts`. The server does the per-caller filtering. The buyer tests therefore pass the component the rows a buyer would receive and assert that nothing extra is shown or invented.

## Key elements
- **`STAFF_ROWS`**: three fixture entries: `created` and `paid` (buyer audience) and a staff-only `status_overridden` with actor and note text.
- **`BUYER_ROWS`**: the first two staff rows with `actor` stripped.
- **`signIn(staff, canWrite?)`**: signs in a test viewer (`u1`) and sets one tenant ability. Staff get `display:Order`. Buyers get `read:Order` pinned to `userId: 'u1'`. `canWrite` adds `update:Order`.
- **`pageOf(items, page, totalPages)`**: builds a paginated `{ items, meta }` response.
- **`mountTimeline(rows, ownerId?)`**: spies on `useOrdersStore().fetchTimeline` to resolve `rows`, mounts `OrderTimeline` with `orderId: 'o1'` and `refreshKey: 'a'`, flushes promises, and returns `{ wrapper, fetchTimeline }`.
- **`beforeEach`**: installs a fresh Pinia and loads the `en` locale.
- **Test groups** (all found through `data-test` selectors):
  - **Staff view**: every row is shown with actor and note, and a staff-only badge appears on rows the buyer can't see.
  - **Own money**: staff see an "own order" chip on rows whose actor matches `ownerId`. There is no chip when the owner doesn't match, when there is no owner, or for a buyer.
  - **Buyer view**: no actor and no staff badge are shown, and an empty state appears when there are no rows.
  - **Reading**: it refetches only when `refreshKey` changes. A rejected fetch shows an in-place error and not the empty state.
  - **Leaving a staff note**:
    - The note form and a privacy warning appear only with `update:Order`.
    - On submit, `addNote` is called with the trimmed text, the box is cleared, the timeline is refetched, and `fetchOrder('o1', { forced: true })` is called.
    - On failure, the text is kept and the error is shown beside the box, with no refetch.
    - An empty or whitespace-only note is not sent.
  - **Withdrawing a note's text**: starts with a `NOTE_ROWS` fixture of one note with text and one already withdrawn. The visible part of the file ends here.

## Relationships
- **`src/modules/orders/components/OrderTimeline.vue`**: the component under test, mounted with the `vuetify` and `i18n` plugins.
- **`src/modules/orders/store.ts`**: `useOrdersStore` supplies `fetchTimeline`, `addNote` and `fetchOrder`, which are spied on and mocked. The real store is never called over the network.
- **`tests/support/unit/fake-session.ts`**: `signInForTest()` is called by `signIn` before the viewer and abilities are set on the session store.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at module load.

## Notes
- Access is decided by which ability `signIn` sets: `display` makes the viewer staff, and a pinned `read` makes them a buyer.
- After a successful note, `fetchOrder` is called with `forced: true`. The spec comments that the note's path sits under the order's, so the transport forgot the order's tag and the order has to be read again.
- The "reading" error test mounts the component directly, with no `refreshKey` or `ownerId`.
- The spec also imports `useSessionStore` (`@/infrastructure/session.ts`), `i18n` and `loadLocale` (`@/i18n`), and the Vuetify instance (`@/ui/vuetify`).
