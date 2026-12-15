---
source: src/modules/orders/components/UserPurchaseHoldDialog.vue
source_sha256: 14022934fff87cc0c886c002fcfda992dd4d2c9dbad8089b2fb25c4d895e9429
context_sha256: 10aa4803129176ba51a29c465bb521de80e7e12d25b1a333ee41fe8707da56fc
generated_at: 2026-12-14T11:51:50.500152+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/components/UserPurchaseHoldDialog.vue

## Purpose
A `v-model` dialog that collects the details for pausing checkout on a single account: an end date and an optional note. The buyer reads the note along with the refusal, so the note is meant to give the reason and a way to contest it (GDPR Art. 22(3)), and the form says so. The component only collects input. The parent page performs the write.

## Key elements
- **`target` prop** (`{ id, name }`, optional): the user the hold is for. It is `undefined` while the dialog is closed. The card renders only when `target` is set (`v-if`), and its title includes `target.name`.
- **`v-model` (`isOpen`)**: a required boolean that controls visibility, declared with `defineModel`.
- **Events**:
  - `confirm(hold: PlacePurchaseHoldRequest)`: emitted with the request body.
  - `cancel`: emitted when the admin backs out.
- **`untilDate` / `note`**: local form state. The date is `YYYY-MM-DD`.
- **`tomorrow()`**: returns the UTC date one day after today as `YYYY-MM-DD`. It sets the `min` of the date input and the earliest valid date. Its JSDoc says "Today", but the function returns tomorrow.
- **`watch(isOpen)`**: each time the dialog opens, it sets `untilDate` to tomorrow and clears `note`. One instance serves every user, so the form is re-seeded on open.
- **`dateValid`**: true when the date matches `^\d{4}-\d{2}-\d{2}$` and is `>= tomorrow()`. It is compared as a string. It drives the field error through `fieldErrorProps` and disables the confirm button.
- **`handleConfirm`**: does nothing if the date is invalid. Otherwise it emits `confirm` with `until: "<date>T23:59:59.999Z"`, which is the end of the chosen day in UTC. It adds `note` only when the trimmed note is non-empty, and it sends the trimmed value.
- **`handleCancel`**: sets `isOpen` to false and emits `cancel`.
- **Template**: `DialogShell` (width `DIALOG_MAX_WIDTH.form`) wraps a `v-card`. The card has an `h2` title using the shell's `titleId` slot prop, an intro paragraph, a date `v-text-field`, and a `v-textarea` for the note with `maxlength="500"`. Cancel and confirm buttons sit below. Text comes from `user-purchase-hold-dialog.*` i18n keys plus `generic.cancel`.
- **`data-test` hooks**: `user-purchase-hold-dialog`, `user-purchase-hold-until`, `user-purchase-hold-note`, `user-purchase-hold-cancel`, `user-purchase-hold-confirm`.

## Relationships
- **`src/modules/orders/views/HeldAccounts.vue`**: the neighbor in the graph that most likely uses this dialog. The file's own docs say "the page owns the write", meaning the host page handles `confirm` and performs the request. The file does not show that wiring.
- **`src/modules/orders/index.ts`**: a graph neighbor, probably the module entry point. This file does not show how the two connect.
- **`src/modules/orders/tests/user-purchase-hold-dialog.spec.ts`**: the spec for this component. The `data-test` attributes look like its selectors.

## Notes
- Dates are handled in UTC throughout. A hold chosen for a given day ends at 23:59:59.999Z on that day.
- The note is optional and limited to 500 characters. Whitespace-only notes are omitted from the payload.
- Validation is a string comparison of `YYYY-MM-DD` values, so it does not check that the date exists. For example, `2026-02-31` passes the regex, and the code does not guard against it.
- `tomorrow()` is called again on each render and on each confirm, so the minimum date is recomputed when the dialog is used and not fixed when the component is created.
- The file imports `DialogShell`, `DIALOG_MAX_WIDTH`, `fieldErrorProps`, `useI18n`, and the `PlacePurchaseHoldRequest` type from `@types`.
