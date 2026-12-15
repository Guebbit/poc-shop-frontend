---
source: src/modules/payments/components/PaidOutsideFields.vue
source_sha256: 485e521e95ae7234a52d50f2a193842bdab0e624f39edbf859ea4b31794aca2b
context_sha256: fe990742303027a483a7fb825fd47fba3f551ac042bf706b6b9032bfcf874899
generated_at: 2026-12-14T12:07:13.229903+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/PaidOutsideFields.vue

## Purpose
A form fragment for the "already paid outside the app" statement that staff attach to a refund. It shows a switch. When the switch is on, it also shows the method the money went back by and an optional reference. It exposes a single `v-model`: `undefined` while the switch is off, and the contract's `PaidOutside` object while it is on. A caller can send the value as is. The order page and the return page both use it, and each decides where it may be shown.

## Key elements
- **`model`** (`defineModel<PaidOutside | undefined>`, required): the statement, or `undefined` when the money did not go back outside the app.
- **`methods`**: `Object.values(OutsideMoneyMethod)`, the options for the method select. The comment says `card` is never one of them.
- **`enabled`**: a writable computed bound to the `v-switch`. Reading it returns `model !== undefined`. Turning it on sets `{ method: OutsideMoneyMethod.cash }`. Turning it off sets `undefined`, which drops the reference too.
- **`setMethod(method)`**: sets the method and keeps the reference typed so far (`{ ...model.value, method }`).
- **`setReference(value)`**: does nothing if there is no model. Otherwise it writes `{ method, reference }` for a non-empty value. For an empty or `null` value it writes `{ method }` with no reference key.
- **Template**: a root `div` (`data-test="paid-outside-fields"`) holds the switch (`paid-outside-switch`). While `model` is set, it also shows a `v-select` (`paid-outside-method`) and a `v-text-field` (`paid-outside-reference`). Both fields use `hide-details="auto"`.

## Relationships
- `src/modules/payments/enums.ts`: supplies `OutsideMoneyMethod`, which provides the method list and the `cash` default.
- `src/modules/payments/paid-outside-limits.ts`: supplies `paidOutsideReferenceMax`, used as the text field's `maxlength`.
- `src/modules/payments/tests/paid-outside-fields.spec.ts`: the spec for this component. It can target the `data-test` attributes above.
- `src/modules/payments/index.ts`: a graph neighbor of this file. The component does not import it.

## Notes
- An empty reference is removed instead of stored as `""`, because the contract requires at least one character.
- Every method value needs a matching translation key of the form `paid-outside-fields.method-<value>`.
- The component does not decide where it appears. Its host pages do.
