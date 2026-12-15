---
source: src/modules/cart/composables/use-checkout-draft.ts
source_sha256: 82724e06d9f80b552b72fdfd20b428b82850182ab0e8ad72cc3d1c16d78307e5
context_sha256: c0829a0baa6e70c67d35cce2e8dfc4457dee8f1500aec9153b62ed7258ece124
generated_at: 2026-12-14T10:49:22.786064+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/composables/use-checkout-draft.ts

## Purpose
Persists the checkout inputs that only the browser knows (order note, payment choice, shipping address) in `sessionStorage`, keyed by the signed-in user's id. A reload or crashed tab restores them, a different user in the same tab never reads them, and they disappear when the tab closes. The delivery method is deliberately excluded because the server's cart holds it.

## Key elements
- `CheckoutDraft` (interface): `notes: string` (untrimmed), optional `paymentMethodId?: PaymentMethodId`, optional `addressId?: string`.
- `readCheckoutDraft(userId)`: reads and validates the user's saved draft. Returns an empty draft (`notes: ''`) if nothing is saved or storage is unavailable.
- `writeCheckoutDraft(userId, draft)`: saves the draft. A refused write is tolerated, since it only loses a convenience.
- `clearCheckoutDrafts()`: removes every user's draft by key prefix. Intended for checkout completion and session end.
- Internal: `keyFor(userId)` builds the per-user storage key from a shared prefix. `toDraft(value)` narrows parsed storage content, dropping fields of the wrong type.

## Relationships
- Its graph neighbors are `src/modules/cart/components/SignedInCart.vue`, `src/modules/cart/index.ts` and `src/modules/cart/module.ts`, plus the specs `use-checkout-draft.spec.ts`, `cart-view.spec.ts` and `module-badge.spec.ts`. The file itself shows no code that interacts with any of them, so I can't say from this file how they use it. `use-checkout-draft.spec.ts` presumably tests it directly.

## Notes
- Stored values are not trusted. `toDraft` falls back to an empty note and omits any optional field that isn't a string.
- `paymentMethodId` is checked only as a string and cast to `PaymentMethodId`. The API's own method ids are validated when the order is placed.
- `clearCheckoutDrafts` takes no user id, so it clears all users' drafts in the tab, not only the current user's.
