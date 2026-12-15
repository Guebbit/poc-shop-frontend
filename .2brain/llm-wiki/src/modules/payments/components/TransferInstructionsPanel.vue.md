---
source: src/modules/payments/components/TransferInstructionsPanel.vue
source_sha256: 5b534e91af81063b3e16d9b816218b5b5e3e08d1e9d55fa9234df428688b3294
context_sha256: e2f91a05925798e2398872e61c41dae81572e52061dab9057beef98b3374c243
generated_at: 2026-12-14T12:10:13.522117+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/TransferInstructionsPanel.vue

## Purpose
A presentational Vue SFC that shows bank-transfer payment instructions: the deadline, beneficiary, IBAN, optional BIC, and a prominently displayed payment reference. All data comes from a single `instructions` prop (the payment's `nextAction`), so the component makes no store calls.

## Key elements
- **Named `<script>` block**: exports `name: 'TransferInstructionsPanel'`. It sits alongside `<script setup>`, which can't declare a name itself, and gives the component a stable name for devtools and `<KeepAlive>`.
- **`instructions` prop** (`PaymentBankTransferAction`, required): supplies `beneficiary`, `iban`, `bic` (optional), `reference` and `payBy`.
- **`groupedReference`** (computed): splits the reference into 4-character blocks separated by spaces (`REFERENCE_GROUP_LENGTH = 4`). It falls back to the raw reference if the match returns nothing.
- **Template**:
  - A `v-card` with a title and a deadline line formatted by `formatDateTime(instructions.payBy)`.
  - A three-column `dl` grid (label, value, copy button) for beneficiary, IBAN and BIC. The BIC row renders only when `instructions.bic` is set. Only the IBAN row has a copy button.
  - A separate highlighted block for the reference, with the grouped value in large monospace text, a copy button and a hint line.
- **`CopyButton`** (`src/ui/molecules/CopyButton.vue`): used for the IBAN and the reference. It takes `text`, `label` and `failure-key` (`transfer-instructions-panel.copy-failed`).
- **`data-test` hooks**: `transfer-instructions-panel`, `transfer-deadline`, `transfer-beneficiary`, `transfer-iban`, `transfer-bic`, `transfer-reference-block`, `transfer-reference`, `transfer-copy-iban`, `transfer-copy-reference`.

## Relationships
- **`PaymentPanel.vue`**: mounts this component while the payment has a `nextAction`. The component's doc comment says the API already scopes that action to the payment's own buyer and to staff.
- **`src/modules/payments/tests/transfer-instructions-panel.spec.ts`**: the spec for this component. It most likely uses the `data-test` attributes above, though the spec's contents aren't shown.
- **`src/modules/payments/index.ts`**: a module-level neighbor in the dependency graph. The file doesn't show how it is exported.

## Notes
- The copy button for the reference sends the raw, ungrouped `instructions.reference`. Only the displayed text is grouped. The comment says the backend already tolerates spaces, so the component adds none of its own.
- The reference has its own block instead of a `dl` row because it must reach the bank unchanged. It is shown large and grouped, next to its hint.
- All user-visible text uses `transfer-instructions-panel.*` i18n keys via `useI18n`.
- An `eslint-disable-next-line better-tailwindcss/no-restricted-classes` comment allows the custom grid column class on the `dl`. The comment says the layout is used only in this panel.
