---
source: src/modules/returns/tests/return-request-form.spec.ts
source_sha256: 716e99a2c79aa12d2f704a4329ccc51ee6a1ad479b19acbb83be58ddd9b1b4b5
context_sha256: 178ebf671d0915392e9aa717f87ea7b4807c72047ed78ae188b76e9ec3e605ff
generated_at: 2026-12-14T12:38:07.594810+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/return-request-form.spec.ts

## Purpose
Vitest component spec for `ReturnRequestForm.vue`, the returns form. It checks that the form asks before opening, sends only the ticked lines, always carries a reason, and never offers more than is left. The store's `openReturn` is spied, not run for real. The transport is left to `store.spec.ts`.

## Key elements
- **`wireModulesIntoCore()`**: called once at module level before any test.
- **`LINES` / `ALL_REASONS`**: default fixtures. The lines are `p1` Shirt (qty 2) and `p2` Mug (qty 1), both withdrawable. The reasons are `withdrawal`, `defective`, `wrong_item` and `other`.
- **`mountForm(lines, reasons, extra)`**: gets the Pinia store, spies `openReturn` (resolving to `aReturn()`) *before* mounting, then mounts the form with `orderId: 'o1'`, the Vuetify and i18n plugins, and `attachTo: document.body`. `extra` can set `staff` and `exceptions`. It returns `{ wrapper, store }`.
- **`openForm`, `pick`, `chooseReason`**: interaction helpers. `openForm` clicks the open button. `pick` ticks a line's checkbox. `chooseReason` emits `update:modelValue` on the `VSelect` through `emitOn`, then calls `flushPromises`.
- **`beforeEach`**: sets a fresh Pinia and loads the `en` locale.
- **`describe('ReturnRequestForm')`** covers:
  - Only the button shows until the form is opened.
  - A note hint tells the customer not to type phone numbers or addresses.
  - The reason list has no `withdrawal` option, and it is reduced further when the withdrawal period is over.
  - A made-to-order line (`withdrawable: false`) is disabled and unticked when the reason becomes `other`.
  - Ticking a line fills in the full remaining quantity.
  - Submitting with nothing ticked, or with a quantity above what is left, shows an error and does not call the store.
  - A partial return sends only the ticked lines, the reason and the trimmed note. It emits `opened` and closes the form.
  - The remedy choice and its legal notice show only for `defective` or `wrong_item`. `preferredRemedy` is sent, and it is dropped when the reason changes to one with no choice.
  - A blank note is left out of the payload.
  - A rejected `openReturn` keeps the form open, shows an error and emits no `opened`.
  - Cancelling clears the typed state.
- **`describe('staff opening a return for the buyer')`**: with `staff: true`, the form asks for a "stated at" date (`stated-at-date`) and sends it along with the reason. The shown file cuts off partway through this block.

## Relationships
- **`src/modules/returns/components/ReturnRequestForm.vue`**: the component under test. It is driven through `data-test` selectors, its props (`orderId`, `lines`, `reasons`, `staff`, `exceptions`) and its `opened` event.
- **`src/modules/returns/store.ts`**: provides `useReturnsStore`. `openReturn` is spied on the store instance and its call arguments are asserted.
- **`src/modules/returns/tests/return-fixtures.ts`**: provides `aReturn()`, the resolved value of the mocked `openReturn`.
- **`tests/support/unit/wire-modules.ts`**: provides `wireModulesIntoCore`, which runs at import time.
- **`tests/support/unit/mounted-vm.ts`**: provides `emitOn`, used to set the `VSelect` value.

## Notes
- The spy must be installed before `mount`, because the component destructures its actions at setup time. That is why `mountForm` calls `vi.spyOn` first.
- The reason select is driven through its model event, not DOM clicks.
- Assertions on text depend on the English locale, which `beforeEach` loads.
- Payload assertions use `toHaveBeenCalledWith` with exact objects. Optional keys such as `note` and `preferredRemedy` are absent, not `undefined`, when unset.
