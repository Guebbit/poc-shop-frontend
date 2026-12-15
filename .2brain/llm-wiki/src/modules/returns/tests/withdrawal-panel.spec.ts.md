---
source: src/modules/returns/tests/withdrawal-panel.spec.ts
source_sha256: f6764f3ef166b9a07f96b25439f929f630bd37628036a22a3e252f071121e897
context_sha256: 0fe9e0740d940836d7b1c2d5e1f4c4a4da5fe59686dd3ba74bf81a3e1a0c119a
generated_at: 2026-12-14T12:39:56.704195+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/withdrawal-panel.spec.ts

## Purpose
Vitest component spec for `WithdrawalPanel.vue`. It checks that the withdrawal button appears only when the server allows it, asks for confirmation before acting, and reports the outcome. It also covers the returns form and the staff "record a withdrawal" flow. Store actions are spied, as in the sibling component specs. The transport layer is left to `store.spec.ts`.

## Key elements
- `router`: a memory-history router with `ReturnTarget` (`/:locale/returns/:id`) and `Contact` routes, which the panel links to.
- `NO_OPTIONS`: a `ReturnOptions` fixture for an order with nothing to return or cancel. Other tests spread it to build variants.
- `mountPanel(props, existing, options)`: spies `fetchOrderReturns`, `fetchReturnOptions` and `openReturn` on the returns store **before** mounting, because the component destructures its actions at setup. It mounts `WithdrawalPanel` with vuetify, i18n and the router, and stubs `VDialog` as a plain slot wrapper. It returns `{ wrapper, store }`.
- `signInWith(tenant)`: signs in a staff viewer (`role: 'owner'`) with the given tenant abilities.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- Test groups, selected via `data-test` attributes:
  - **Withdrawal button:**
    - The panel renders nothing when there is nothing to show.
    - The deadline is shown as a date only, with no time of day.
    - Before a deadline exists, the text says the period starts at delivery.
    - `openReturn({ orderId: 'o1', reason: 'withdrawal' })` is called only after the dialog confirm resolves true, and the panel then emits `opened`.
    - A declined confirm does nothing.
    - A rejected `openReturn` shows `withdraw-error` and emits no `opened`.
  - **Blocked states:** an `it.each` over `all_excluded`, `window_closed` and `nothing_left`. The button is disabled, a reason and a contact link are shown, and clicking never calls `openReturn`.
  - **Existing returns:** an already-opened withdrawal is listed as `order-return`.
  - **Staff acting for the buyer:** a caller with `update:Return` sees `record-withdrawal-open` and a `ReturnRequestForm` with `staff` true and `exceptions` passed through. A buyer with `canWithdraw` does not get this. A caller with only `read:Return` gets nothing.
  - **Returns form:**
    - It appears when `returnable` is non-empty, even without a withdrawal button.
    - It is absent when nothing is returnable.
    - It receives the server's `returnable` lines unchanged.
    - The reasons it receives are filtered (checked in a test that is cut off in the excerpt).

## Relationships
- `src/modules/returns/components/WithdrawalPanel.vue`: the component under test.
- `src/modules/returns/components/ReturnRequestForm.vue`: found with `getComponent` to assert the props it receives (`staff`, `exceptions`, `lines`, `reasons`).
- `src/modules/returns/store.ts`: `useReturnsStore` actions are spied. The tests assert on `openReturn`.
- `src/modules/returns/tests/return-fixtures.ts`: `aReturn()` builds return records, including the mocked `openReturn` result and the existing-returns list.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load.
- `tests/support/unit/fake-session.ts`: `signInForTest()` is used by `signInWith`.
- `tests/support/unit/mounted-vm.ts`: `emitOn` is imported, but the visible part of the file doesn't use it.
- Outside the listed neighbors, the spec also uses `useDialogStore` (`confirm` is mocked), `useSessionStore` (viewer and abilities), `i18n`/`loadLocale`, and the vuetify plugin.

## Notes
- Spies must be installed before `mount`. In the failure test, `openReturn` is re-mocked with `vi.mocked(store.openReturn)` after mounting. This works because the spy object is the one the component holds.
- Failure messages come from `error.response.data.message`.
- Existing returns are passed with an `as never` cast.
