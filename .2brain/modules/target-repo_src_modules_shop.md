---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/shop/
files: 22
updated: 2026-12-19T12:40:44.222073+00:00
---

# src/modules/shop/

## Purpose

The `shop` module is the storefront tier of the app. It loads the shop's settings (currency, shipping countries, time zone, backorder promise) from `GET /shop`. It contributes the storefront landing to the Home page. It adds shop-specific items to the Terms page. It owns the public About and FAQ prose pages. It is self-contained: removing it removes all of this, including its tests, and the core, which reads `GET /config`, doesn't notice.

## Key parts

- **Manifest and public surface**
  - `module.ts` is the `AppModule` manifest. It loads settings at boot and validates the response. It also registers the landing, the Terms items, and the About and FAQ pages with their menu entry.
  - `index.ts` is the barrel that sibling modules import from.
- **Shop data**
  - `shop.ts` loads the shop record once via `getShop` into module-level Vue refs. Values stay empty or `undefined` until the load resolves. It also provides the `shopToday` date helper.
  - `response-schemas.ts` holds the response-schema rows for `GET /shop`, which are used to validate response envelopes.
- **Prose pages**
  - `routes.ts` defines the public About and FAQ route records.
  - `views/AboutPage.vue` and `views/FaqPage.vue` hold the page structure. Their text comes from the i18n dictionary.
  - `static-pages.yaml` declares the shop's pages, which are appended after the base static pages.
  - `static-page-paragraphs.ts` reads paragraph lists from the dictionary as rendered strings.
- **Slot components** (`components/`)
  - `ShopLanding.vue` fills the Home page's `home` slot with a hero card and three featured cards. Its products link shows only if the products route exists.
  - `ShopTermsItem.vue` and `ShopAccessibilityStatement.vue` fill the `terms-sections` slot. They add the backorder promise and the accessibility-statement requirements (EAA Annex V, plus the microenterprise exemption). They describe what the operator must write, not the final legal text.
- **Tests** (`tests/`)
  - Vitest specs cover the store, routes, landing, accessibility statement, and fixtures.
  - `shop-fixtures.ts` provides the `aShop` factory. `reset-shop.ts` re-exports `resetShop` for tests only, since the barrel doesn't publish it.
  - Cypress specs in `tests/e2e/` cover a11y audits, visual regression (outside `npm run complete`), and static-page cross-links.

## How it connects

- **`products`**: the landing's call-to-action to the products list appears only when that route exists. The landing still renders when the products module is disabled. The FAQ page's Contact call-to-action is conditional in the same way.
- **Modules that depend on `shop`**: the module's own docs say modules that depend on `shop` can import `aShop` from `tests/shop-fixtures.ts`. Sibling specs import `resetShop` from `tests/reset-shop.ts`. The listed neighbours are `cart`, `delivery`, `orders`, `products` and `stats`. The supplied evidence doesn't say which of them import which.
- **Core and infrastructure**: operator identity comes from `GET /config`, read by the core, not from this module. The route table is generated from `openapi.yaml`'s `x-module` stamps, which attribute `GET /shop` to the `shop` backend. E2E specs use shared helpers, including the a11y sweep and `tests/support/e2e/visual-sweep.ts`.

## Where to start

- `module.ts`: shows everything the module contributes in one place.
- `shop.ts`: the data store that other modules read, with its load-once and never-guess contract. `tests/shop.spec.ts` documents that contract.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_shop["src/modules/shop/"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_delivery["src/modules/delivery/<br/>30 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_stats["src/modules/stats/<br/>37 files"]
    m_src_modules_shop --- m_scripts_audit
    m_src_modules_shop --- m_src_infrastructure
    m_src_modules_shop --- m_src_modules_cart
    m_src_modules_shop --- m_src_modules_delivery
    m_src_modules_shop --- m_src_modules_orders
    m_src_modules_shop --- m_src_modules_products
    m_src_modules_shop --- m_src_modules_stats
    style m_src_modules_shop stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_delivery|src/modules/delivery/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_products|src/modules/products/]] · [[target-repo_src_modules_stats|src/modules/stats/]]

## Files
- `src/modules/shop/components/ShopAccessibilityStatement.vue` — A Vue single-file component that renders the accessibility-statement section of the terms page. It describes what the operator's statement must cover (EAA Annex V) and notes the microenterprise exemption. It is contributed to the `terms-sections` slot as one list item, so a build without the `shop` module shows none of it. The text is the module's own locale keys, so the component describes the requirement and does not contain a statement itself.
- `src/modules/shop/components/ShopLanding.vue` — The storefront landing component, contributed to the Home page's `home` slot. It renders a static hero card and a translated grid of three featured showcase cards. The call-to-action link to the products list is shown only if that route exists, so the landing still renders when the products module is disabled.
- `src/modules/shop/components/ShopTermsItem.vue` — A small Vue single-file component that adds the shop module's backorder promise to the "red box" on the terms page. It is contributed to the `terms-sections` slot as list items, so a build without the `shop` module lists none of it. It holds a description of the legal text the operator must write, not the final text.
- `src/modules/shop/index.ts` — Public barrel for the Shop module. It lists everything the module exposes to sibling modules, so siblings import from one entry point instead of reaching into internals or copying logic.
- `src/modules/shop/module.ts` — App-module manifest for the shop tier: a plain object that satisfies `AppModule`. It loads the shop's settings at boot, validates the response, and contributes the storefront landing to the Home page. It also adds two items to the Terms page and owns the About and FAQ pages with their menu entry. Deleting the module removes all of this together, and the core (which reads `GET /config`) doesn't notice.
- `src/modules/shop/response-schemas.ts` — Declares the response-schema rows for the `shop` module. Its only operation is `GET /shop`, which the generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to the `shop` backend. The rows are used to validate response envelopes.
- `src/modules/shop/routes.ts` — Defines the route records for the shop module's two public prose pages: About and FAQ. Anyone can read them, signed in or not. The file's own comments say the text comes from the dictionary and the structure (feature grid, FAQ topics) comes from the view. The pages are about the shop itself, not a domain.
- `src/modules/shop/shop.ts` — Loads the shop record once from `GET /shop` (via `getShop`) and keeps it in module-level Vue refs. The record holds the currency, the countries the shop ships to, the time zone and the backorder promise. It holds shop settings only. Who runs the site comes from `GET /config` (`operator`), which the core reads. Everything is empty or `undefined` until the load resolves.
- `src/modules/shop/static-page-paragraphs.ts` — Provides a small helper that reads a list of paragraphs from the i18n dictionary and returns them as rendered strings. It supplies the shop's prose content: the About page and the accessibility statement on the Terms page.
- `src/modules/shop/static-pages.yaml` — Declares the prose (static) pages that the shop module adds to the site's base set of static pages. They are appended after the base pages in link order.
- `src/modules/shop/tests/e2e/a11y.cy.ts` — Cypress e2e spec that declares which routes of the `shop` module get an accessibility audit. It holds only the route list. The sweep mechanism lives in a shared helper. The file sits inside the module so that deleting the module also deletes its a11y coverage.
- `src/modules/shop/tests/e2e/shell.visual.cy.ts` — Cypress visual-regression spec for the shop module's shell: the landing page, prose pages, and shell screens (mobile drawer, not-found) rendered with the shop's content. Baselines are stored in `__snapshots__/` next to the file, so removing the shop module removes its baselines. It is deliberately outside `npm run complete`. The file's header points to `tests/support/e2e/visual-sweep.ts` for why a pixel diff is a report, not a gate.
- `src/modules/shop/tests/e2e/static-pages.cy.ts` — Cypress end-to-end spec that runs against the real app. It checks that the shop's About page renders and that the cross-links between the prose pages work. The test ends on the legal notice and confirms it shows the operator's own name.
- `src/modules/shop/tests/reset-shop.ts` — A test-only re-export of `resetShop` from the shop module. It forgets the loaded shop between test cases. The `shop` barrel doesn't publish `resetShop`, because no module has a production reason to use it. Specs in sibling modules import it from this file instead.
- `src/modules/shop/tests/routes.spec.ts` — Vitest spec that pins the shop module's two static prose pages (About and FAQ). It checks the module's raw route records directly, not a resolved router. Each page must be public, carry a title for the announcer, and use the route name that `staticPageRouteName` computes, since all links to these pages are by name.
- `src/modules/shop/tests/shop-accessibility-statement.spec.ts` — Vitest unit test for the `ShopAccessibilityStatement` component, which is the shop's item in the Terms page's red box. That item is the accessibility statement the operator must write, with the lines it must cover and the exemption. The test checks that the component renders this content in each supported language.
- `src/modules/shop/tests/shop-fixtures.spec.ts` — A Vitest spec that checks the `aShop` factory from `shop-fixtures.ts`. It confirms the factory builds a valid default shop when called with no override. The header comment says the shop it builds must be one "the generated schema accepts".
- `src/modules/shop/tests/shop-fixtures.ts` — Provides a typed test-data factory for the `Shop` type. Its output is checked against the generated `GetShopResponse` schema, like every factory in `tests/support/unit/fixtures.ts`. Modules that depend on `shop` can import it.
- `src/modules/shop/tests/shop-landing.spec.ts` — Vitest spec for `ShopLanding.vue`, the storefront landing that the shop module places in the Home page's `home` slot. It checks that the hero and featured cards render, and that the products button shows only when the build routes `ProductsList`.
- `src/modules/shop/tests/shop.spec.ts` — Vitest spec for the `shop` module's store. It pins down the contract stated in the file header: one request no matter how many readers ask, empty until the data is known, retried after a failure, and never a guessed default. It also covers the `shopToday` date helper.
- `src/modules/shop/views/AboutPage.vue` — The storefront's About page. The component holds the page structure: an intro, a "what you can try" feature grid, an "under the hood" stack list, and a "take it for a spin" walkthrough with call-to-action buttons. All visible text comes from the i18n dictionary under `static-pages.about.*`.
- `src/modules/shop/views/FaqPage.vue` — The shop's FAQ page. It shows questions grouped by topic, each topic as a heading over an accordion of expansion panels. It ends with a "still stuck?" contact call-to-action, shown only when the build includes a `Contact` route.

---
[[target-repo_INDEX|← target-repo index]]
