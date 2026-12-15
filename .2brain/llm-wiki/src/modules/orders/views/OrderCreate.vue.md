---
source: src/modules/orders/views/OrderCreate.vue
source_sha256: 7da38e96dd2867c8712dfa95277b13a97b25e412a1ef2d34ee2397f45e2fc4f5
context_sha256: 826eabc7724adae891d3f06d33fdd09579fd843e9c1e312652bb7634e64a4067
generated_at: 2026-12-14T12:04:27.751476+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/views/OrderCreate.vue

## Purpose
Staff-facing "New order" screen for a counter sale, phone order, or money taken outside the app. It is a create form built on `useStructureFormValidation` inside `FormCard`. The buyer defaults to "No account (walk-in)". A viewer who may read users can instead pick an account. Order lines come from the shared product picker. No payment is taken here: the order opens like any other and the cash is recorded on it afterwards.

## Key elements
- **Named component block**: a plain `<script>` exports `name: 'OrderCreatePage'`, used for devtools and `<KeepAlive>`.
- **`canPickAccount`**: computed from `session.can('read', 'User')`. Without it the buyer is always a walk-in, and the template shows a static note in place of the buyer radio group.
- **`forAccount` / `setForAccount`**: toggle between walk-in and account buyer. Switching back to walk-in clears `userId`, resets the account picker and drops the email prefill.
- **`schema`**: computed. It uses `orderCreateForAccountSchema` when `forAccount` is true and `orderCreateSchema` otherwise.
- **`useStructureFormValidation`**: provides `form` (`{ userId?, email?, items }`), `formErrors`, `showErrors`, `isDirty`, `isSubmitting`, `handleSubmit` and `applyServerErrors`. It is configured with a lazy `formElement` getter on the `FormCard` ref, `revalidateOn: locale`, and an `onInvalid` toast (`generic.fix-errors`).
- **`setAccount`**: sets `userId`, calls `pickAccount(id)` and prefills the email from the picked account. It does not overwrite an email staff typed themselves.
- **`clearPrefill`**: blanks the email only if it still equals the last prefilled value, so a receipt is never sent to a released account.
- **Line building** (`pendingProduct`, `pendingQuantity`, `lineTitles`, `addLine`, `removeLine`):
  - `addLine` truncates the quantity and ignores a missing product or a quantity below 1.
  - A product already in the list has its quantity increased instead of getting a second line.
  - Product titles are cached so lines show names rather than ids.
  - `removeLine` filters a line out by `productId`.
- **`submitForm`**:
  1. Clears any blocking error.
  2. Runs `handleSubmit`, which builds the body with `toRequestBody('CreateOrderBody', …)`.
  3. Calls `createOrder`.
  4. On success, calls `markSaved()`, shows the `order-create-page.success-create` toast, and pushes to the `OrderTarget` route with the new id.
  5. On failure, passes the error to `applyServerErrors`. Unmapped errors go to `reportSubmitError`.
- **Template**: `FormCard` (submit test id `order-create-submit`, back link to `SalesOrders`), the buyer radio group, an account `v-autocomplete`, an email field, and a lines section with a product autocomplete and quantity input. The remainder of the template is not shown here.

## Relationships
- **`src/modules/orders/store.ts`**: `useOrdersStore().createOrder` is the API call behind submit.
- **`src/modules/orders/schemas.ts`**: supplies `orderCreateSchema` and `orderCreateForAccountSchema`, swapped according to the buyer kind.
- **`src/modules/orders/composables/use-account-picker.ts`**: supplies the account search box state (`query`, `options`, `search`, `pick`). `pick` returns the email used for prefill.
- **`src/modules/orders/tests/order-create-view.spec.ts`**: the view's test suite.
- **`src/infrastructure/utils/logger.ts`** and **`src/modules/account/views/TwoFactorChallenge.vue`**: graph neighbors, but the visible part of this file has no direct interaction with either.
- **Other imports (not graph neighbors)**: `useProductPicker` from `@/modules/inventory` (the shared product search and options, also used by stock screens), `FormCard`, `InlineErrorAlert`, `useLeaveGuard`, `useBlockingError`, `toRequestBody`, `useSessionStore`, `routerLinkI18n`, `fieldErrorProps`, and the toolkit's `useNotificationsStore`.

## Notes
- **Leave guard**: `useLeaveGuard(isDirty, () => session.isAuth)` warns before a half-built order is lost. `markSaved()` lifts the guard before navigating after a save. The session check tells a forced sign-out from a user's choice.
- **Error handling**: a failed create that no field can absorb blocks the form in place through `useBlockingError`, not through a toast.
- **Navigation**: `router.push` is deliberately fire-and-forget. A navigation failure must not turn a completed create into an error, and `router.onError` reports it.
- **Request body**: an absent account is omitted from the body rather than sent as `null`, since a create has nothing to clear.
- **Walk-in without `read:User`**: a viewer without `read:User` can still create orders but never sees the customer list.
