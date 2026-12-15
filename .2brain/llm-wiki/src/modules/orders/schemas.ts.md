---
source: src/modules/orders/schemas.ts
source_sha256: 9b48b026b9a8bd881772c95ee25951c17fe19085c409158a9695565a27981d9e
context_sha256: 88be701cc90cf6c444ca8e4b467b0370bd9e9b7c68afa0eef7b08aace908d80a
generated_at: 2026-12-14T11:55:36.843759+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/schemas.ts

## Purpose
Zod validation schemas for the order forms (order edit, order creation, and staff address corrections). Error messages are thunks (`error: () => translate(...)`), so they are resolved at parse time rather than when the schema is defined.

## Key elements
- `ordersSchema`: the whole order form. Every field is optional, and most are also nullable, because the forms are also used for partial updates. `email` must be a valid email when it is present.
- `shippingAddressCorrectionSchema`: staff's corrected shipping address (`correctOrderShippingAddress`). `fullName`, `street`, `city`, `zip` and `country` are required. `phone` is optional.
- `billingAddressCorrectionSchema`: extends the shipping schema with an optional `vatNumber`. It is checked case-insensitively, by upper-casing the value and testing it against the contract's regex. An empty value passes.
- `orderCreateSchema`: staff's new order (`createOrder`). It needs a valid `email` and an `items` array with at least one line (`productId`, plus an integer `quantity` of at least 1). `userId` is optional, so a walk-in order with no account is allowed.
- `orderCreateForAccountSchema`: extends `orderCreateSchema` so that `userId` must be a non-empty string. It is for buyers who have an account. Without this rule, a missing `userId` would quietly turn the order into a walk-in order.
- `addressText(max)` (private): a trimmed string capped at `max`, with the cap shown in the error message. Empty strings pass.
- `requiredAddressText(max)` (private): `addressText` plus a non-empty check.

## Relationships
- **`@api/schemas`**: provides the generated contract limits that the address schemas use (the maximum lengths and the VAT number regex), so the form rules follow the API contract.
- **`@/i18n`**: `translate` supplies all of the error messages.
- **`src/modules/orders/components/BillingAddressForm.vue` and `src/modules/orders/components/ShippingAddressForm.vue`**: the address forms. They correspond to the billing and shipping correction schemas, and the message keys are named `billing-address-form.*` and `shipping-address-form.*`.
- **`src/modules/orders/views/OrderCreate.vue`**: the order-creation view. The `order-create-page.*` message keys and the create schemas point to it.
- **`src/modules/orders/views/OrderEdit.vue`**: the order edit view, which matches the "whole order form / partial updates" role of `ordersSchema`.
- **`src/modules/orders/tests/schemas.spec.ts` and `src/modules/orders/tests/schemas-i18n.spec.ts`**: tests for the schemas' validation behavior and for their i18n messages.

## Notes
- All fields in `ordersSchema` are optional, so it enforces almost nothing beyond the email format.
- `country` does not use the length helpers, because it comes from an ISO 3166-1 select. The only rule an operator can break is leaving it empty.
- The billing form sends the VAT number upper-cased, but the schema accepts it in any case.
- The shipping address form's message keys (`shipping-address-form.error-too-long`, `error-required`) are used for every address field, including the billing address fields.
