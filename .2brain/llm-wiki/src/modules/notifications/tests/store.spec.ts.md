---
source: src/modules/notifications/tests/store.spec.ts
source_sha256: 7c8046c64f2653b01662a221f74e3e85c4aef8462ddb2a7dbd1668e6a15b71cd
context_sha256: 506e7790c7f4e9f533aace8a79eaec77eb49e3c31cfab70feea4036bc6efc12c
generated_at: 2026-12-14T11:42:47.831887+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/store.spec.ts

## Purpose
Unit spec for the notifications inbox store (`useNotificationsInboxStore`). It checks how server rows become persistent messages in the toolkit's message store, how refetches (`sync`), stream frames (`receiveCreated`) and the bell's writes change them, and what each failure leaves behind. The transport is mocked. The generated client, the toolkit store and the inbox store are real.

## Key elements
- **`answers`**: a record keyed by `METHOD /url`. Each test sets it before acting. A plain payload is returned as a resolved promise. A function is called instead, so a route can fail or act mid-request.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a router over `answers`. Payloads are parsed through `parseOrvalFixture`, so canned answers must match the real response schema.
- **`row(id, overrides)`**: builds a `notifications.staff.outbox-dead` notification. Its text includes the row's id, so each row reads differently.
- **`serverHolds(rows)`**: sets the `GET /notifications` answer to `{ items: rows }`.
- **`holdRead(rows)`**: makes `GET /notifications` wait until the test releases it, using `Promise.withResolvers`. It returns the release function, which lets reads overlap.
- **`refusal(status)`**: a rejecting answer shaped like `onResponseReject`'s error (`status` plus `errors: [{ message: 'boom' }]`).
- **`requests()`**: lists the `METHOD url` calls the mocked transport saw.
- **`toolkit()`**: returns the toolkit's `useNotificationsStore()`.
- **`ECHO_CODE` / `echoPreferred`**: a stand-in notice, registered with `registerNotices`. Its text is the `preferred` language list the store passed in.
- **Setup hooks**:
  - `beforeAll` wires notices and registers the echo notice.
  - `beforeEach` creates a fresh Pinia, clears mocks, resets `answers` with defaults for `POST /notifications/read-all` and `DELETE /notifications`, and loads the `en` locale.
  - `afterEach` restores real timers.
- **`describe('sync')`** covers:
  - The read is sent with the `Session-Passive: true` header.
  - Rows are added as persistent messages, newest first, with text rendered in the reader's language.
  - Rows already waiting are added quietly, appearing in the bell and not as toasts.
  - Known rows are updated in place, and a shown toast stays shown.
  - A quietly added row gets no auto-hide timer.
  - A toast the reader closed does not come back.
  - Rows the server dropped are removed locally, with no `DELETE` request.
  - Non-notification messages are left alone.
  - A row pushed on the stream mid-read is not treated as dropped, including with two overlapping reads where the older one ends first.
  - A failed read shows a toast and keeps the existing items.
- **`describe('a read that is still out when something else happens')`**: starts with a case about a stream-pushed notification surviving overlapping reads. The visible content ends partway through this block.

## Relationships
- Tests `../store` (`useNotificationsInboxStore`: `sync`, `receiveCreated`, `items`, `unreadCount`).
- Mocks `@/infrastructure/http` (`src/infrastructure/http/index.ts`) and asserts on its `orvalMutator` calls and options.
- Uses `registerNotices` and the `AppNotice` type from `../notice-registry` to add the echo notice.
- Uses three helpers from `tests/support/unit/`:
  - `wire-modules.ts`: `wireModulesIntoCore()` runs at import time.
  - `wire-notices.ts`: `wireNotices()` runs in `beforeAll`.
  - `orval-fixture-schema.ts`: `parseOrvalFixture` validates every canned response.
- Uses `useNotificationsStore`, `EToastType` from `@guebbit/vue-toolkit`, plus `i18n`/`loadLocale` from `@/i18n`, and the `Notification` type from `@types`.

## Notes
- `ECHO_CODE` is deliberately missing from the contract's union, so rows using it are answered unchecked.
- It follows the same transport-mocked approach as the wishlist store's spec.
- The `refusal` and mid-read tests rely on function answers, which bypass `parseOrvalFixture` unless the function parses its payload itself, as the overlap tests do.
