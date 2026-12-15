---
source: src/modules/addresses/module.ts
source_sha256: 1bf60d58d734b21899b60afaf66e1b48783d03b66393daed6821f50d8e93c10e
context_sha256: ddf68990b0799feac2d5de81dee77fe37d4874a5737647139eb04f9fc08e9257
generated_at: 2026-12-14T10:38:57.707989+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/module.ts

## Purpose
Module manifest for the `addresses` module: the visitor's address book. It is a plain object satisfying `AppModule`, spliced into the kernel registry by name. It supplies the profile-page address panel, the dialog shared by both screens, and the picker the checkout mounts.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest, with `name: 'addresses'`.
- **`slots['profile-sections']`**: registers a lazily loaded `ProfileAddresses.vue` (via `defineAsyncComponent`) in the profile page's slot, so the form stays out of the eager entry chunk.
- **`routes: []`**: the module has no routes and no navigation entry of its own.
- **`loadingKeys: ['addresses']`**: declares the module's loading key.
- **`responseSchemas`**: lazy import of `addressesResponseSchemas` from `./response-schemas`.
- **`locales`**: lazy `en` and `it` dictionaries from `./locales/*.json`, wrapped with `dictionary` from `@/kernel/registry`.
- **`devBlocks`**: dev-only (`import.meta.env.DEV`, otherwise `undefined`) documentation block titled "Address book". It links to `docs/modules/addresses.md` and has two lines pointing to the `Profile` route (owned by `account`) and the `Cart` route (owned by `cart`).

## Relationships
- **`src/modules/cart/module.ts`**: the cart module imports the address picker from this module's barrel for checkout. This module's dev block points at the cart's `Cart` route (`routeOf: 'cart'`).
- **`account`** (not a listed neighbor): owns the profile page and never imports this module. The panel reaches it only through the `profile-sections` slot.
- **`@/kernel/registry`**: provides the `AppModule` type and the `dictionary` helper.

## Notes
- Without this module, the profile page simply has no address section.
- Subdomain: `supporting`. The context map is `docs/modules/addresses.md`.
- Vite folds `import.meta.env.DEV` to false in a build, so the dev-block text does not reach production.
