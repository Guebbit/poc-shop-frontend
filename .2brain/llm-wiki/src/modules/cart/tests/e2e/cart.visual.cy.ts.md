---
source: src/modules/cart/tests/e2e/cart.visual.cy.ts
source_sha256: e41e96469071fc15507459a26b16132fd41e7b8ce1864742f3f28c64953ae681
context_sha256: d97f6affca201e813a70439743c2e2e0026755e4087340673f5bb211255ae014
generated_at: 2026-12-14T10:57:27.628259+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/cart.visual.cy.ts

## Purpose
Cypress visual-regression spec for the cart module's own screen. It is only a screen list: it declares which routes, viewports and states to photograph, and delegates the actual capture and comparison to a shared sweep helper. Baseline images live in a `__snapshots__/` folder beside the file, so they are deleted along with the module.

## Key elements
- `cartWithOneLine` — a route function. It calls `DELETE /cart/items` as `user`, looks up the `product.inStock` subject id, then calls `POST /cart/items` with quantity 1, and yields `/en/cart`. The cart therefore already holds one line on first paint.
- First `sweepVisual('cart', [...], 'user')` call — photographs the cart screen, with `#cart-page` as the ready selector:
  - `['cart', '/en/cart', '#cart-page']` is the plain tuple entry.
  - `cart, one line` on the phone viewport, in the default theme and again with `theme: 'dark'`.
  - `cart, checkout` on the phone, scrolled to `[data-test=cart-summary]`, to capture the address pickers, payment method and checkout button below the fold.
  - `cart, clear confirm` on the phone, with a `prepare` hook that clicks `[data-test=cart-clear]` and waits for `[data-test=app-dialog]` to be visible.
- Second `sweepVisual('the shell, signed in', [...], 'user')` call — a `home-signed-in` entry for `/en`, on desktop and phone. It waits for `#home-page [data-test=shop-landing]`, and its `prepare` hook waits for `[data-test=user-menu]` to be visible.

## Relationships
- `tests/support/e2e/visual-sweep.ts` — supplies `sweepVisual`, which does the capture and comparison. This file passes it a suite name, a list of screen entries (tuples or objects with `name`, `route`, `readySelector`, `viewports`, `theme`, `scrollTo`, `prepare`) and the user role `'user'`.
- `src/modules/cart/tests/guest-cart.property.spec.ts` — no direct interaction is visible in this file.

## Notes
- This suite is not part of `npm run complete`. Run it with `npm run test:e2e:visual`. Re-record with `npm run test:e2e:visual:update` only after looking at the diff image. The header says re-recording without looking makes the suite worthless.
- The second sweep, for the signed-in header, lives here because the pinned cart entry belongs to the cart. The shell's own sweep photographs the header without it.
- The home landing renders for guests before the session loads. The `prepare` hook therefore waits for the user menu so the signed-in header and the lazy banners (verify-email, staff enrollment) are present.
- The `cart, one line` name is used for both the default-theme and dark-theme entries, and only `theme` distinguishes them. How the sweep names the snapshots is defined in `visual-sweep.ts`, not here.
