---
source: src/modules/site/module.ts
source_sha256: f0f34882e72591ae8eaa35f5c8d6c18d6e5794eb9e0acf5bf39b017eb326530b
context_sha256: 84a73853a1cba1dfccc3541b36330c96cdd8dd4896318e1189ece0fba4f3fe6b
generated_at: 2026-12-14T12:47:13.669698+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/module.ts

## Purpose
App-module manifest for the `site` module, which covers who runs the site (the operator's identity). It is a plain object that `satisfies AppModule`. It registers routes, locales, slot contributions and a dev-only help block. It also declares the slot names the module owns. The operator's identity comes from `GET /config` (`operator`). It is used by the privacy page, the legal notice, the footer line and the block on a sign-in module's Terms page. Subdomain: `generic`. The context map is `docs/modules/site.md`.

## Key elements
- **Default export**: the `AppModule` object, with these fields:
  - `name: 'site'`.
  - `devBlocks`: only set when `import.meta.env.DEV` is true, otherwise `undefined`. It holds a "Who runs this" block linking to `docs/modules/site.md`. Its lines point to the `legal` and `privacy` static-page routes through `staticPageRouteName`. It also has two text-only lines, one of them `serverOnly`, about the `NODE_LEGAL_*` backend settings.
  - `routes`: imported from `./routes`.
  - `locales`: lazy `en` and `it` JSON dictionaries, loaded from `./locales/*.json` and wrapped with `dictionary`.
  - `slots`: lazy `defineAsyncComponent` contributions. `FooterOperator.vue` goes into `app-footer`. `OperatorIdentityBlock.vue` goes into `operator-identity`.
- **`declare module '@/kernel/slots'` augmentation**: adds three keys to `SlotNames`. All three receive nothing.
  - `privacy-storage`: the cookies-and-storage table. A contribution is one `<tbody>` of rows.
  - `privacy-sections`: the checklist in the red box on the privacy page. A contribution is one or more `<li>` items (`LegalChecklistItem`).
  - `operator-identity`: the page that says who runs the site, such as a sign-in module's Terms page.

## Relationships
- `./routes` (`src/modules/site/routes.ts`): its default export is used as the module's `routes`.

## Notes
- The slot names are declared here, not in the kernel, so deleting the module folder removes them too. The augmentation targets the exact interface that declares them, because declaration merging only works that way.
- `site` only fills `app-footer` and `operator-identity`. It declares `privacy-storage` and `privacy-sections` but contributes nothing to them. Other modules supply those contributions.
- Every contribution is lazy, so none joins the eager entry chunk.
- The module reaches no sibling module. The terms page and other modules' storage rows arrive through slots.
- The dev block is folded away in production builds, because Vite replaces `import.meta.env.DEV` with `false`.
- The dev block says the operator setting is optional for this module. Until the backend sets `NODE_LEGAL_*`, there is no footer line and the Legal page opens with the red box. A module that sells refuses to start without it.
