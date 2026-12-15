---
source: src/modules/payments/tests/transfer-instructions-panel.spec.ts
source_sha256: e5483682f8a380dbe3876f43f80bd7e60ba0fce2e3b386d4306907d8f39d81ef
context_sha256: fa4aa551acdf12e3e7d30bd9b9385828d91a1a03c7fd73330a473b58acdc24a0
generated_at: 2026-12-14T12:17:51.898201+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/transfer-instructions-panel.spec.ts

## Purpose
Vitest spec for `TransferInstructionsPanel`, a presentational component. It focuses on the one failure that would silently break a customer's bank transfer. The reference shown on screen must be a grouped version of the same characters the copy button puts on the clipboard, never a different string.

## Key elements
- `INSTRUCTIONS`: a fixture `PaymentBankTransferAction` with type `bank_transfer`, a `payBy` date, beneficiary `Guebbit Shop`, an IBAN, a BIC and an RF reference.
- `writeText`: a `vi.fn` stub assigned to `navigator.clipboard`, reset with `mockClear()` before each test.
- `mountPanel(instructions?)`: mounts the component with the `vuetify` and `i18n` plugins. It defaults to `INSTRUCTIONS`.
- `beforeEach`: sets a fresh Pinia, clears the clipboard stub, and awaits `loadLocale('en')`.
- Tests, selected via `data-test` attributes:
  - The reference displays as 4-character blocks: `RF13 2EY8 H44V JAVZ KX80 JRL`.
  - The copy-reference button writes the raw, ungrouped `RF132EY8H44VJAVZKX80JRL`.
  - If `writeText` rejects, copying the IBAN adds a notification with the message `transfer-instructions-panel.copy-failed`. The test reads this from `useNotificationsStore().messages`.
  - The beneficiary and IBAN render unchanged, with no grouping.
  - The BIC row (`transfer-bic`) is absent when `bic` is `undefined`.
  - The deadline row (`transfer-deadline`) is always present.

## Relationships
- Mounts `src/modules/payments/components/TransferInstructionsPanel.vue`. It passes the `instructions` prop and relies on the component's `data-test` hooks: `transfer-reference`, `transfer-copy-reference`, `transfer-copy-iban`, `transfer-beneficiary`, `transfer-iban`, `transfer-bic` and `transfer-deadline`.
- Uses the app's `i18n` and `loadLocale` from `@/i18n` and `vuetify` from `@/ui/vuetify`. It imports `useNotificationsStore` from `@guebbit/vue-toolkit` and the `PaymentBankTransferAction` type from `@types`.

## Notes
- The module's own translation dictionary is installed at app boot, not in this spec. The failure-notification assertion therefore compares against the raw i18n key rather than translated text.
- The clipboard stub is installed once at module load. The copy-failure test uses `mockRejectedValueOnce`, so the rejection applies to a single call only.
- The tests return promises instead of using `async`/`await`.
