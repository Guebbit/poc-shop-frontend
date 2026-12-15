---
source: src/modules/orders/components/OrderTimeline.vue
source_sha256: 657b48d87b530e4f6cb3701328b4236788c1b8801d1e11492c793fc07440ef2f
context_sha256: 4859330a2b49171a51df8b88eadffce45a3169d60868861ea827eab73e160f59
generated_at: 2026-12-14T11:50:47.229391+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/components/OrderTimeline.vue

## Purpose
Vue SFC that shows an order's history on the order page: one line per event, newest first, paged with a "show older" button. The server decides which rows the caller may read, so the component does no filtering. Staff get every row with the actor and any note text. Buyers get only buyer-visible rows and never an actor. Staff with `update:Order` can also add staff notes and remove the text of existing notes.

## Key elements
- **Named script block**: a plain `<script>` gives the component the name `OrderTimeline`, for devtools and `<KeepAlive>`.
- **Props**:
  - `orderId`: the order whose history is shown.
  - `refreshKey?`: any value that changes when the order changes. The history is re-read when it does.
  - `ownerId?`: the order's buyer.
- **State**:
  - `entries`: the loaded rows. It is `undefined` until the first read lands.
  - `meta`: pagination of the newest page the server answered.
  - `hasOlder`: true while `meta.page < meta.totalPages`.
  - `loading`: derived as no entries and no read error. A refresh keeps the rows on screen.
  - `loadingOlder`, `noteText`, `savingNote`, `removingNoteId`.
- **Error state**: four `useBlockingError()` instances (`readError`, `olderError`, `noteError`, `removeError`). Each is shown inline, beside the thing that failed, through `InlineErrorAlert`.
- **`tools`**: a `TimelineTools` object that binds i18n (`t`, `te`) and the formatters (`formatCurrency`, `formatDay`, `formatUtcDate`) for `describeTimelineEntry`.
- **`lines`**: computed. It maps each entry to `{ entry, line, text }`, where `line` comes from `describeTimelineEntry` and `text` is only present on variants that carry it.
- **`isByBuyer(entry)`**: true when `entry.actor === ownerId`. It drives the "own order" chip for staff.
- **`load()`**: reads the newest page and replaces all loaded rows, dropping older pages. A `latestRead` counter makes a stale response discard its result.
- **`showOlder()`**: fetches `meta.page + 1` and appends it, skipping ids already shown. It ignores the result if a reset started in the meantime. A failure stays beside the button and the rows are kept.
- **`rereadOrder()`**: calls `fetchOrder(orderId, { forced: true })` after a note write or removal. This hands the order's etag back to the transport, so the order form's next save is still checked.
- **`saveNote()`**: trims the text and ignores an empty note. It calls `addNote`, clears the box, shows a toast, then runs `load()` and `rereadOrder()`.
- **`removeNoteText(eventId)`**: calls `deleteNote`, shows a toast, then runs `load()` and `rereadOrder()`.
- **`watch`** on `[orderId, refreshKey]` with `immediate: true`: triggers `load`.
- **Template** (the visible part):
  - A `<section data-test="order-timeline">` with a labelled `<h2>` title.
  - A note form, shown only when `session.can('update', 'Order')`. It has a textarea (max 2000 chars, with counter), an inline error and a submit button. The button is disabled while saving or when the text is blank.
  - A read-error alert.
  - A loading line.
  - An empty-state line.

## Relationships
- `src/modules/orders/domain/index.ts` and `src/modules/orders/domain/timeline.ts`: supply `describeTimelineEntry` and the `TimelineTools` type used to build each line. The component imports them from `../domain`.
- `src/modules/orders/store.ts`: `useOrdersStore()` supplies `fetchTimeline`, `fetchOrder`, `addNote` and `deleteNote`.
- `src/modules/orders/tests/order-timeline.spec.ts`: the component's test, per the dependency graph.
- `src/modules/orders/views/OrderTarget.vue`: a graph neighbor. This part of the file does not show how it interacts with the component, but the docs say the owning page re-reads the order on every move and the timeline follows it through `refreshKey`.
- `src/modules/orders/index.ts`: a graph neighbor. This part of the file shows no direct interaction with it.
- `src/infrastructure/utils/logger.ts`: a graph neighbor. This part of the file shows no direct use of it.
- Other imports, not in the graph neighbor list: the session store (`can(...)` gates the note form), `useBlockingError`, the currency and date formatters, `InlineErrorAlert`, and the `@guebbit/vue-toolkit` notifications store (`addMessage` shows the toasts).

## Notes
- Staff-only badges (for rows the buyer cannot see) and the "own order" chip are described in the module docs. Their template markup is beyond the visible part of the file.
- `load()` deliberately drops older pages. The head of the history may have grown, and offset paging could otherwise leave a moved boundary.
- Offset paging on a list that grows at its head can repeat a row on the next page, so `showOlder` de-duplicates by id.
- The server keeps notes staff-only and encrypted. Removing a note's text keeps the row.
