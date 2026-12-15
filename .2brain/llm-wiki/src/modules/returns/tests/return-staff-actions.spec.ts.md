---
source: src/modules/returns/tests/return-staff-actions.spec.ts
source_sha256: c1915dd93a9d3798caeaa52f952bd5154c388ce8cd11fa38ec391f14b057ab42
context_sha256: 391ed389d7b08d4d27fb98c35309b88a0e773fdfeb853619a1b9301094b98146
generated_at: 2026-12-14T12:38:25.837436+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/return-staff-actions.spec.ts

## Purpose
Vitest spec for the `ReturnStaffActions` component. It checks that the staff moves (approve, decline, receive, and so on) render from `Return.actions` alone, and that each move calls the returns store with the arguments the store expects. The store's methods are spied, so the HTTP transport is left to `store.spec.ts`.

## Key elements
- `wireModulesIntoCore()`: called at module load to register the modules the component depends on.
- `mountActions(item)`: spies on and mocks the store methods `approve`, `decline`, `receive`, `recordProof`, `close` and `cancel`. Each resolves to `aReturn()`. It then mounts `ReturnStaffActions` with the `item` prop and the vuetify and i18n plugins, and returns `{ wrapper, store }`.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- `signInAs(canRefund)`: signs in a fake staff user (role `owner`). It grants the tenant ability `receive Return`, plus `create Refund` when `canRefund` is true.
- `describe('ReturnStaffActions')` covers these cases:
  - **No actions open:** nothing renders.
  - **Approve:** clicking calls `store.approve('r1')` and emits `changed`.
  - **Decline:** submitting with no reason does not call the store. Choosing a reason in the `VSelect` (via `emitOn`) calls `store.decline('r1', 'no_defect_found', undefined)`.
  - **Receive:** with nothing kept back it calls `store.receive('r1', undefined)`. A handling deduction typed as `4.5` is sent as `{ handlingDeduction: '4.50' }`. A toast containing "refund is not settled yet" appears when the receipt returns status `received`.
- Nested `describe('the remedy for a faulty or wrong item')` covers:
  - A withdrawal shows the deduction field and no remedy choice.
  - `defective` or `wrong_item` returns hide the deduction.
  - The buyer's `preferredRemedy` is preselected, and staff can override it, for example by sending `{ remedy: 'replace' }`.
  - When `proofOfSendingAt` is set and `refundOnProof` is true, the remedy is locked to refund and the other options are disabled. With no `refundOnProof`, the options stay enabled.
  - With no stated wish, the remedy defaults to `refund`.
- Nested `describe('a refund already paid outside the app')`:
  - The `paid-outside-switch` is hidden from a caller who can receive but not refund.
  - Once the switch is on, the form sends the paid-outside data (a reference is entered in `paid-outside-reference`). The visible content cuts off before the assertions.

## Relationships
- `ReturnStaffActions.vue`: the component under test. The spec finds its elements by `data-test` attributes (such as `return-approve`, `return-decline-form` and `return-receive-form`) and listens for its `changed` event.
- `store.ts`: provides `useReturnsStore`. The spec spies on its actions and asserts the arguments they receive.
- `return-fixtures.ts`: provides `aReturn()`, which builds `Return` objects with overridable `actions`, `status`, `reason`, `preferredRemedy` and similar fields.
- `tests/support/unit/fake-session.ts`: provides `signInForTest`, used by `signInAs`.
- `tests/support/unit/fixtures.ts`: provides `aProblem`, imported in the visible portion but not used there.
- `tests/support/unit/mounted-vm.ts`: provides `emitOn`, used to drive the Vuetify `VSelect`.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.

## Notes
- The `actions` object on each fixture drives what renders, and each test spells out the full set of flags.
- The money amount is sent as a string with two decimals (`'4.50'`), even though the input is typed as `4.5`.
- Toast text is read from `useNotificationsStore().history`.
- `signInAs` also uses `useSessionStore` from the session infrastructure to set the viewer and abilities.
