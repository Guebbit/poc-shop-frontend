---
source: src/modules/orders/tests/order-create-view.spec.ts
source_sha256: 7bbf03e404afd6ecd5a2013c8579876ad1f74a6f9062f8a09733470f6ed14861
context_sha256: 14da6d6961fb73252d452a7841663f2584cc3ec1a27dfb474e1a7b4c7b749e7a
generated_at: 2026-12-14T11:58:49.086792+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/order-create-view.spec.ts

## Purpose
Vitest suite that mounts the real `OrderCreate.vue` ("New order") page against a real memory-history router. It covers what the form refuses before sending, the exact payload for walk-in vs. account orders, who sees the account picker, where a successful create navigates, and how email prefill behaves. The store call is spied. The product and account searches are canned, since their own suites cover them.

## Key elements
- **Module mocks**
  - `vi.mock('@/modules/inventory')` replaces `useProductPicker` with two fixed products: `p1` Widget and `p2` Gadget.
  - `vi.mock('@api')` keeps the real client but overrides `searchUsers` to return two users: `u7` ada and `u8` bob.
- **`router`**: a real router with a `/:locale` parent route and children from `collectModuleRoutes(enabledModules)`. The redirect after a create is therefore a real navigation.
- **`signInAsStaff(canReadUsers)`**: signs in through `signInForTest`, sets a `manager` viewer, and grants `create Order`. With `canReadUsers` it also grants `read User`.
- **`mountPage()`**: spies on `useOrdersStore().createOrder` before mounting, because the view destructures it at setup. It mounts `OrderCreate` with the router, vuetify and i18n, and stubs `LayoutDefault`. It returns `{ wrapper, create }`.
- **Interaction helpers**
  - `addLine` picks a product, sets the quantity and clicks Add.
  - `fillEmailAndSubmit` types the email and submits the form.
  - `openAccountPicker` switches to an account buyer, emits `update:search`, and waits for 2 options.
  - `emailOf` reads the email field's value.
- **`beforeEach`**: sets a fresh Pinia, clears `document.body`, loads the `en` locale and navigates to `/en/sales/orders/new`.
- **Cases in the `OrderCreate` describe** (the visible portion of the file):
  - An order with no lines is refused and nothing is sent.
  - A missing email is refused and nothing is sent.
  - A walk-in order sends `{email, items}` with no account, then navigates to `/en/orders/o1`.
  - Adding the same product again merges quantities, and removing a line drops it.
  - A viewer who can't read users gets no buyer toggle or account picker, only a walk-in note.
  - A chosen account sends `userId`. Switching back to walk-in drops it.
  - The email is prefilled from the picked account and follows account changes.
  - A typed email is never overwritten.
  - The start of a case about blanking a prefilled email when the account goes away.

## Relationships
- `src/modules/orders/views/OrderCreate.vue`: the component under test. It is found through `data-test` hooks such as `order-product`, `order-email` and `order-account`.
- `src/modules/orders/store.ts`: `useOrdersStore().createOrder` is spied and mocked to resolve `anOrder(...)`. The assertions check its payload.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at import time to register modules.
- `tests/support/unit/fake-session.ts`: `signInForTest` provides the signed-in state.
- `tests/support/unit/fixtures-users.ts`: `aUser` builds the canned search results.
- `tests/support/unit/fixtures.ts`: imports `aProblem`. The visible portion doesn't use it.
- It also uses `anOrder` from a cart fixtures file, the session store, i18n, vuetify and the module registry.

## Notes
- The store must be spied before mounting, so `mountPage` always does this first.
- The account picker debounces its search, so `openAccountPicker` uses `vi.waitFor` instead of a fixed delay.
- Tests are written as promise chains that are returned, not as `async/await`.
- `aProblem` is imported, which suggests refusal-handling cases further down. The visible portion doesn't show them.
