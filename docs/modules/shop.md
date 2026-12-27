---
type: concept
audience: [developer]
group: supporting
---

# shop

::: tip At a glance
**Owns** — the shop's commerce settings, read once from `GET /shop`: currency, decimal places, ship-to countries, backorder promise and time zone. Also the storefront landing on the Home page, and the About and FAQ pages with their menu entry.
**Depends on** — nothing. `cart`, `delivery`, `orders`, `payments`, `products` and `stats` read it through the barrel.
**Breaks if you change** — the barrel's readers (`shopCurrency`, `shipToCountries`, `backorderPromiseDays`, `shopToday`, `startOfShopDay`, `endOfShopDay`, `loadShop`). Six modules import them.
:::

| Fact          | This module               |
| ------------- | ------------------------- |
| **Subdomain** | `supporting`              |
| **Publishes** | the readers in `index.ts` |

## The story

The module loads the shop's settings from its own `setup` at boot, and holds them in refs that are
empty until known: a price label never guesses a currency. A failed read is logged and retried by
the next reader.

The Home page itself is an empty shell in the app tier. The shop fills it: `module.ts` contributes
`components/ShopLanding.vue` (hero, featured cards, a "browse products" button shown only when
`ProductsList` is routed) to the `home` slot, imported statically (it is the page: a lazy chunk would
land after the route's own and shift it), with its copy under `shop-landing.*` in the
module's own `locales/`. A build without the shop shows the layout hero and nothing else.

The module also owns the shop's two prose pages, About and FAQ. It lists them in its own
`static-pages.yaml` (the build adds them to the shell's terms, privacy and legal, so the footer and
the pages' cross-links list them last), declares their routes in `routes.ts` and the one menu
entry that reaches them in `module.ts`, and keeps their views in `views/` and their words under
`static-pages.about.*` and `static-pages.faq.*` in its `locales/` (the `static-pages` namespace is
shared with the shell, one entry per page). Both are public. A build without this module has
neither page, no menu entry and no footer link to them; `src/modules/shop/static-page-paragraphs.ts` is the one
reader of their paragraph lists, and the accessibility statement uses it too.

Who runs the site is not here. The operator's legal identity and the Terms version come from
`GET /config` (`src/infrastructure/config.ts`), which the core reads, so the footer, the Terms, the
Legal notice and the Privacy pages work with this module removed.

## On the Terms page

It fills the `terms-sections` slot of [`account`](./account.md) with two items: `components/ShopTermsItem.vue`, what the operator must write about the backorder promise (a description, never the text), and `components/ShopAccessibilityStatement.vue`, the accessibility statement the operator must write, with the lines it must cover (EAA Annex V) and the microenterprise exemption; its words are this module's `terms-accessibility` locale keys. A build without this module lists neither.

## Running and testing the shop

Shared pages describe the apparatus; the shop's own facts live here.

- **Run it.** `npm --prefix ../boilerplate-node-backend run demo` boots the real API on an in-memory, seeded database, on :3000 (data resets when the process does; cache and queue run `disabled`). Open `http://localhost:8080` for a product grid with demo items, a working cart and a working login (`customer@example.com` / `Demo-User1!`); the locale-first route is `/en/products` ([Run locally](../build/run-locally.md)).
- **The demo dataset.** `boilerplate-node-backend/scenarios/*.ts`: the seeded records, one file per module that owns them (ids, emails, roles, titles, prices, who has what in their cart and their orders). It is the one dataset a human sees when opening either app; every restore reseeds it, and `cy.loginAs('user')` types its credentials into a real form, so it cannot be generated. A shape it cannot produce is a record to add to the dataset, not a generator to introduce ([The demo profile](../build/demo-profile.md)). It differs from the backend's `src/modules/<name>/factories.ts` ("give me _a_ product") and from `boilerplate-node-backend/tests/support/contract-data.ts` (payloads that violate one declared constraint): three different questions.
- **Counts and roles.** `cy.loginAs('admin')` holds the shop's `admin` role and the installation's `operator` role, so it reaches both the shop screens and the observability dashboard. `cy.navigateTo('/en/products')` goes by path, never by label. An assertion on a count is an assertion about a role.
- **Seed guarantees.** Each module declares the guarantees its scenario makes, and `boilerplate-node-backend/scenarios/check.ts` fails the backend's own suite when a built scenario stops offering one; this repo asks the backend for the rows by name rather than keeping a copy.
- **Replay.** `cy.restore()` replays the shop it built at boot ([Live E2E](../build/live-e2e.md)).
