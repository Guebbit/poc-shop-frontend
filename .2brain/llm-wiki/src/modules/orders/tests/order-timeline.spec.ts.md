---
source: src/modules/orders/tests/order-timeline.spec.ts
source_sha256: 0473eba2ee76f0193be9e5da4890124136f13549ea3a9ac2bb343e5612062c1d
context_sha256: c6b171b11089bb6d45606812493cde88cb3cc2c75ee7c09dde44b5a9d00dd68f
generated_at: 2026-12-19T11:33:35.955086+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/order-timeline.spec.ts

## Purpose
Vitest component spec for `OrderTimeline.vue` in isolation. It checks what the timeline renders for staff versus buyers, that it re-reads when the order changes, and how the staff-note form and note-withdrawal behave. The store's `fetchTimeline` is stubbed (its own call is covered in `store.spec.ts`). Per-caller filtering is the server's job, so the buyer tests pass in buyer-shaped rows and assert nothing extra is shown or invented.

## Key elements
- `STAFF_ROWS`: fixture with three entries: `created` and `paid` (audience `buyer`) and a staff-only `status_overridden` that has an actor and note text.
- `BUYER_ROWS`: the first two staff rows with `actor` removed.
- `signIn(staff, canWrite = false)`: signs in a fake session with viewer `u1` and sets tenant abilities. `display:Order` makes the viewer staff. `read:Order` pinned to `userId: 'u1'` makes them a buyer. `canWrite` adds `update:Order`.
- `pageOf(items, page, totalPages)`: builds a paginated `{ items, meta }` response.
- `mountTimeline(rows, ownerId?)`: spies on `useOrdersStore().fetchTimeline`, mounts `OrderTimeline` with `orderId: 'o1'` and `refreshKey: 'a'`, flushes promises, and returns `{ wrapper, fetchTimeline }`.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- Test groups, all located through `data-test` selectors:
  - **Staff view**: rows appear in order with the actor and note text, and a staff-only badge shows only on the staff-only row.
  - **Own money**: staff see an "own order" chip on rows done by the order's owner (`ownerId`). No chip appears for other owners, a missing owner, or a buyer viewer.
  - **Buyer view**: no actor and no staff badge are shown, and an empty history shows an empty state.
  - **Reading**: it re-fetches only when `refreshKey` changes. A rejected fetch shows an in-place error (for example "Order not found") and not the empty state.
  - **Leaving a staff note**:
    - The form and a privacy warning appear only with `update:Order`.
    - Staff with read-only access and buyers get no form.
    - A successful submit calls `addNote('o1', 'Called')` with the text trimmed, then clears the box, re-fetches the timeline, and calls `fetchOrder('o1', { forced: true })`.
    - A failed write keeps the text, shows the error beside the box (for example "Too many requests"), and does not re-fetch.
    - Whitespace-only text is not sent.
  - **Withdrawing a note's text**: uses a `NOTE_ROWS` fixture with one note that has text and one already withdrawn. The visible part of the file ends partway through this group.

## Relationships
- `src/modules/orders/components/OrderTimeline.vue`: the component under test, mounted with the Vuetify and i18n plugins.
- `src/modules/orders/store.ts`: `useOrdersStore` supplies `fetchTimeline`, `addNote` and `fetchOrder`, which are spied on or mocked.
- `tests/support/unit/fake-session.ts`: `signInForTest()` starts the fake signed-in session, which `signIn` then adjusts.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at module load to register the modules into the core.

## Notes
- After a successful note, `fetchOrder` is forced because the note's path sits under the order's, so the transport had forgotten the order's cache tag. The test comment gives this as the reason.
- The test titled "shows no box to %s" is parametrised, and its first case ("staff who can only read") calls `signIn(true)`.
- `signIn` calls `signInForTest()` first and then overrides `viewer` and abilities.
- Other imports not in the dependency graph: `useSessionStore` (session viewer and abilities), `i18n`/`loadLocale`, `vuetify`, and the `OrderTimelineEntry` type from `@types`.
