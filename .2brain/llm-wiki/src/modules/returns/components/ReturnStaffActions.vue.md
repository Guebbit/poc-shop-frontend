---
source: src/modules/returns/components/ReturnStaffActions.vue
source_sha256: b67a0c9149ac064f8dcd70cbd0fc9927c6c9b5e97740a18ab7bfeebb782a0cf8
context_sha256: a10a37604ab34b181f444ff3ad0994be34ff60052d38037e155cc244724489fb
generated_at: 2026-12-14T12:34:45.347524+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/components/ReturnStaffActions.vue

## Purpose
Staff-facing action panel for a single return. It offers six moves: approve, decline, record proof of sending, receive, close by hand, and cancel. The component renders whatever the server reports in `Return.actions` and does not re-implement the return lifecycle. Each move that needs input has its own validated form.

## Key elements
- **Named script block**: a plain `<script>` exports `name: 'ReturnStaffActions'` for devtools and `<KeepAlive>`. `<script setup>` can't declare a name.
- **Props / emits**: takes `item: Return`. Emits `changed` after any move succeeds, so the page can re-read the order statuses and money.
- **Store actions**: `approve`, `decline`, `receive`, `recordProof`, `close` and `cancel` come from `useReturnsStore()`. `loading` comes from `storeToRefs` and disables all buttons so two moves can't race.
- **`useBlockingError`** (`moveError`, `reportMoveError`, `clearMoveError`): keeps a server message in place after a lost race (409) or a refused amount (422).
- **Forms**: each uses `useStructureFormValidation` from `@guebbit/vue-toolkit`, with a zod schema. Each revalidates on locale change and toasts `generic.fix-errors` when invalid.
  - **Decline**: `reason` (from `DECLINE_REASONS`) plus `message`. The message is required when the reason is `other`.
  - **Receive**: `handlingDeduction` (empty, or a non-negative decimal normalized for the current locale), `remedy`, and a per-line `restock` record. `isValidRestock` accepts an integer from 0 up to the line's quantity. `startingRestock()` defaults each line to its full quantity. `setRestock` replaces the record so validation sees the change. The initial remedy is `refund` if `item.refundOnProof` is set. Otherwise it is `item.preferredRemedy`, falling back to `refund`.
  - **Proof of sending**: `sentAt` (not in the future), `carrier` and `reference` (trimmed, 1–200 chars), and `refundOnProof` (boolean).
  - **Close** and **Cancel**: each takes only an optional `note`, validated with `closeNoteSchema` or `cancelNoteSchema`. These notes are kept in the audit row.
- **Computed flags**:
  - `showRestocked`: true for staff (`can('read','Return')`) once any line has `restocked` defined.
  - `underGuarantee`: `hasRemedyChoice(item.reason)`.
  - `remedyOptions` and `declineOptions`: translated select choices.
  - `canPayOutside`: needs `can('create','Refund')`, and either not under guarantee or a `refund` remedy.
  - `proofOpensRefund`: true for a `withdrawal`, or for a guarantee reason with "refund on proof" ticked.
- **`paidOutside`**: a `PaidOutside` ref, kept outside the receive form schema. It records staff's statement that the buyer was already paid back outside the app. `PaidOutsideFields` is imported from `@/modules/payments`.

## Relationships
- `src/modules/returns/store.ts`: `useReturnsStore` supplies the six move actions and the `loading` state.
- `src/modules/returns/schemas.ts`: supplies the decline, close and cancel note schemas, their max lengths and `DECLINE_REASONS`.
- `src/modules/returns/domain/remedy.ts`: supplies `hasRemedyChoice` and `REMEDIES`, which drive the remedy choice and the guarantee logic.
- `src/modules/returns/index.ts`: the module's barrel file, listed as a graph neighbor.
- `src/modules/returns/views/ReturnTarget.vue`: the neighbor view that presumably hosts this panel and handles `changed`.
- `src/modules/returns/tests/return-staff-actions.spec.ts`: the spec for this component.
- `src/infrastructure/utils/logger.ts`: a graph neighbor. In the visible portion of the file it isn't used.
- Outside the returns module it depends on the session store (permission checks via `can`), the money and formatter utilities, `InlineErrorAlert`, i18n, and the notifications store.

## Notes
- The receive form seeds from props once. This is intentional, and an eslint disable (`vue/no-setup-props-reactivity-loss`) marks it.
- A guarantee remedy is free of charge, so no handling deduction applies under guarantee.
- The buyer is never shown restock counts. That display is staff-only.
