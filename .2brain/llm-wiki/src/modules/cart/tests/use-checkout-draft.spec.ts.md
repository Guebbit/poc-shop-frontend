---
source: src/modules/cart/tests/use-checkout-draft.spec.ts
source_sha256: 6bb4a54b19f333a7232eea470298892277e3fd7e9d860b4867471243cd286602
context_sha256: be9a8ca69bc2a9b01a7f754e6da0c886f78e2cf1fed98fac47bb1652a9e9f6d9
generated_at: 2026-12-14T11:07:05.256700+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/use-checkout-draft.spec.ts

## Purpose
Vitest spec for the checkout draft helpers in `use-checkout-draft.ts`. It pins down what a page reload must restore at checkout: the customer's note, payment choice and picked address. It also checks that one user's draft never leaks to another on the same tab.

## Key elements
- `beforeEach` — clears `sessionStorage` before each test so tests don't affect each other.
- **Round trip** — `writeCheckoutDraft('u1', {notes, paymentMethodId, addressId})` followed by `readCheckoutDraft('u1')` returns the same object.
- **Empty / partial drafts** — a first visit reads as `{ notes: '' }`. Fields that were never chosen (`paymentMethodId`, `addressId`) are omitted from the result rather than returned as empty values.
- **User isolation** — a draft written for `u1` is not returned for `u2`, which reads as `{ notes: '' }`.
- **Clear all** — `clearCheckoutDrafts()` removes the drafts of every user (for checkout and logout) and leaves unrelated `sessionStorage` keys untouched.
- **Damaged data** — invalid JSON, or a value with the wrong types (`notes: 5`, `addressId: 7`), reads as `{ notes: '' }` instead of throwing.

## Relationships
- Tests `readCheckoutDraft`, `writeCheckoutDraft` and `clearCheckoutDrafts` from `src/modules/cart/composables/use-checkout-draft.ts`. This is the only module it imports from the project.

## Notes
- The tests rely on the storage key format `checkout-draft:<userId>`. The damaged-value test writes to `checkout-draft:u1` directly, so changing the key format in the composable would break this test.
- The tests use the global `sessionStorage`, so they need a DOM-like test environment.
