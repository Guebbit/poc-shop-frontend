---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/shop/
files: 22
updated: 2026-12-14T15:19:56.911202+00:00
---

# src/modules/shop/

## Purpose

The `shop` module is the storefront tier of the app. It loads the shop's own settings (currency, ship-to countries, time zone, backorder promise) once at boot from `GET /shop`. It contributes the storefront landing to the Home page and two items to the Terms page. It also owns the public About and FAQ prose pages and their menu entry. It is self-contained: the core only reads `GET /config`, so removing the module removes the settings load, its readers and those pages without the core noticing.

## Key parts

- **Manifest and public surface**
  - `module.ts` is the `AppModule` manifest. It wires the settings load, the slot contributions, the routes and the menu entry.
  - `index.ts` is the barrel through which sibling modules import.
- **Shop settings**
  - `shop.ts` holds the settings in module-level Vue refs and fetches them once via `getShop()`. The state stays empty until the data is known, with no guessed default currency.
  - `response-schemas.ts` declares the response-schema row for `GET /shop`, used to validate response envelopes.
- **Slot components** (`components/`)
  - `ShopLanding.vue` goes in the Home page's `home` slot. It shows a hero card and three featured cards. Its products link appears only if the `ProductsList` route exists.
  - `ShopTermsItem.vue` (the backorder promise) and `ShopAccessibilityStatement.vue` (EAA Annex V coverage and the microenterprise exemption) go in the `terms-sections` slot. Both describe the legal text the operator must write and do not contain the final text.
- **Static pages**
  - `routes.ts` defines the public About and FAQ routes.
  - `views/AboutPage.vue` and `views/FaqPage.vue` hold the page structure. The text comes from i18n keys. The FAQ's contact call-to-action appears only if a `Contact` route exists.
  - `static-pages.yaml` appends the shop's prose pages to the base set.
  - `static-page-paragraphs.ts` reads paragraph lists from the dictionary.
- **Tests** (`tests/`)
  - Vitest specs cover the store, routes, landing, accessibility statement and fixtures.
  - `shop-fixtures.ts` provides the `aShop` factory. `reset-shop.ts` re-exports `resetShop` for sibling specs, since the barrel does not publish it.
  - Cypress specs in `tests/e2e/` cover accessibility audits, visual baselines and static-page links. They live inside the module, so deleting the module deletes them too.

## How it connects

- **Repository root / `src/infrastructure/`**: the module plugs into the core through the `AppModule` manifest, the `home` and `terms-sections` slots, and the generated route table built from `openapi.yaml`'s `x-module` stamps. The core does not depend on the shop being present. Shop-wide fields such as the operator come from `GET /config`, which the core reads.
- **`src/modules/products/`**: `ShopLanding.vue` links to the products list only if the `ProductsList` route exists, so the landing still renders when the products module is disabled.
- **`src/modules/cart/`, `delivery/`, `orders/`**: these are connected in the dependency graph. The shop supplies the shop-level settings that the barrel exposes, such as the currency a price input is sized from before any resource carries its own. Sibling specs reuse `aShop` and `resetShop` from `tests/`.

## Where to start

- `module.ts`: shows everything the module contributes, including the settings load, slots, pages and menu entry.
- `shop.ts`: the shop's settings store that other modules read. `tests/shop.spec.ts` documents its contract.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_shop["src/modules/shop/"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_delivery["src/modules/delivery/<br/>30 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_shop --- m_src_infrastructure
    m_src_modules_shop --- m_src_modules_cart
    m_src_modules_shop --- m_src_modules_delivery
    m_src_modules_shop --- m_src_modules_orders
    m_src_modules_shop --- m_src_modules_products
    style m_src_modules_shop stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_delivery|src/modules/delivery/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_products|src/modules/products/]]

## Files
- `src/modules/shop/components/ShopAccessibilityStatement.vue` — A Vue single-file component that renders the accessibility-statement section of the terms page. It describes what the operator's statement must cover (EAA Annex V) and notes the microenterprise exemption. It is contributed to the `terms-sections` slot as one list item, so a build without the `shop` module shows none of it. The text is the module's own locale keys, so the component describes the requirement and does not contain a statement itself.
- `src/modules/shop/components/ShopLanding.vue` — The storefront landing component, contributed to the Home page's `home` slot. It renders a static hero card and a translated grid of three featured showcase cards. The call-to-action link to the products list is shown only if that route exists, so the landing still renders when the products module is disabled.
- `src/modules/shop/components/ShopTermsItem.vue` — A small Vue single-file component that supplies the shop module's contribution to the terms page's red box: the backorder promise. It is contributed to the `terms-sections` slot as a list item, so a build without the `shop` module lists none of it. The file holds a description of the legal text the operator must write, not the final text.
- `src/modules/shop/index.ts` — Public barrel for the Shop module. It lists everything the module exposes to sibling modules, so siblings import from one entry point instead of reaching into internals or copying logic.
- `src/modules/shop/module.ts` — App-module manifest for the shop tier. It is a plain object satisfying `AppModule`. It loads the shop's settings once at boot, contributes the storefront landing to the Home page, adds two items to the Terms page, and owns the About and FAQ pages with their menu entry. The core only reads `GET /config`, so deleting the module removes the settings load, its readers and those pages without the core noticing. The context map is in `docs/modules/shop.md`.
- `src/modules/shop/response-schemas.ts` — Declares the response-schema rows for the `shop` module. Its only operation is `GET /shop`, which the generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to the `shop` backend. The rows are used to validate response envelopes.
- `src/modules/shop/routes.ts` — Defines the route records for the shop module's two public prose pages: About and FAQ. Anyone can read them, signed in or not. The file's own comments say the text comes from the dictionary and the structure (feature grid, FAQ topics) comes from the view. The pages are about the shop itself, not a domain.
- `src/modules/shop/shop.ts` — Holds the shop's own settings (currency, ship-to countries, time zone, backorder promise), read once from `GET /shop` via `getShop()` and kept in module-level Vue refs. It is the shop-level source of truth for things like the currency a price input is sized from before any resource carries its own. It does not cover who operates the site; that comes from `GET /config` (`operator`) and is read by the core.
- `src/modules/shop/static-page-paragraphs.ts` — Provides a small helper that reads a list of paragraphs from the i18n dictionary and returns them as rendered strings. It supplies the shop's prose content: the About page and the accessibility statement on the Terms page.
- `src/modules/shop/static-pages.yaml` — Declares the prose (static) pages that the shop module adds to the site's base set of static pages. They are appended after the base pages in link order.
- `src/modules/shop/tests/e2e/a11y.cy.ts` — Cypress e2e spec that declares which routes of the `shop` module get an accessibility audit. It holds only the route list. The sweep mechanism lives in a shared helper. The file sits inside the module so that deleting the module also deletes its a11y coverage.
- `src/modules/shop/tests/e2e/shell.visual.cy.ts` — Cypress visual-regression spec for the shop module's shell: the landing page, prose pages, and shell screens (mobile drawer, not-found) rendered with the shop's content. Baselines are stored in `__snapshots__/` next to the file, so removing the shop module removes its baselines. It is deliberately outside `npm run complete`. The file's header points to `tests/support/e2e/visual-sweep.ts` for why a pixel diff is a report, not a gate.
- `src/modules/shop/tests/e2e/static-pages.cy.ts` — Cypress end-to-end spec that runs against the real app. It checks that the shop's About page renders and that the cross-links between the prose pages work. The test ends on the legal notice and confirms it shows the operator's own name.
- `src/modules/shop/tests/reset-shop.ts` — A test-only re-export of `resetShop` from the shop module. It forgets the loaded shop between test cases. The `shop` barrel doesn't publish `resetShop`, because no module has a production reason to use it. Specs in sibling modules import it from this file instead.
- `src/modules/shop/tests/routes.spec.ts` — A Vitest spec that pins the shop module's two static prose pages (About and FAQ) against the module's own route records in `../routes`, not a resolved router. It checks that each page is public, has a title the announcer can read, and uses the route name that `staticPageRouteName` computes. That last check matters because every link to these pages is by name.
- `src/modules/shop/tests/shop-accessibility-statement.spec.ts` — Vitest unit test for the `ShopAccessibilityStatement` component, which is the shop's item in the Terms page's red box. That item is the accessibility statement the operator must write, with the lines it must cover and the exemption. The test checks that the component renders this content in each supported language.
- `src/modules/shop/tests/shop-fixtures.spec.ts` — A Vitest spec that checks the `aShop` factory from `shop-fixtures.ts`. Its header comment says the factory should build a shop that the generated schema accepts without any override.
- `src/modules/shop/tests/shop-fixtures.ts` — Provides a typed test-data factory for the `Shop` type. Its output is checked against the generated `GetShopResponse` schema, like every factory in `tests/support/unit/fixtures.ts`. Modules that depend on `shop` can import it.
- `src/modules/shop/tests/shop-landing.spec.ts` — Vitest spec for `ShopLanding.vue`, the storefront landing that the shop module places in the Home page's `home` slot. It checks that the hero and featured cards render, and that the products button shows only when the build routes `ProductsList`.
- `src/modules/shop/tests/shop.spec.ts` — Vitest spec for the `shop` store. It pins down the module's contract: one request no matter how many readers ask, empty state until the data is known (no guessed default currency), and a retry after a failure.
- `src/modules/shop/views/AboutPage.vue` — The storefront's About page. The component holds the page structure: an intro, a "what you can try" feature grid, an "under the hood" stack list, and a "take it for a spin" walkthrough with call-to-action buttons. All visible text comes from the i18n dictionary under `static-pages.about.*`.
- `src/modules/shop/views/FaqPage.vue` — The shop's FAQ page. It shows questions grouped by topic, each topic as a heading over an accordion of expansion panels. It ends with a "still stuck?" contact call-to-action, shown only when the build includes a `Contact` route.

---
[[target-repo_INDEX|← target-repo index]]
