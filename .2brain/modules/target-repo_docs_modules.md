---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: docs/modules/
files: 30
updated: 2026-12-19T08:45:54.906917+00:00
---

# docs/modules/

## Purpose

`docs/modules/` is the "vertical" cut of the project documentation: one Markdown page per application module (cart, orders, products, users and so on). Each page explains what that module owns, what it depends on, and what breaks if it changes. The section start page states the division of labour: a horizontal page in `docs/understand/` owns a *mechanism*, and a module page owns a *decision*. It also warns that the app owns almost none of the domain it displays. Totals, eligibility and permissions are decided server-side, so these pages describe screens, client state and client-side rules.

## Key parts

- **`start.md`**: the section index. It has a "which section answers which question" table, the page-per-module rule, and a Mermaid map of all modules grouped by tier. A `module-map.spec.ts` check fails if a module on disk is missing from the map.
- **Core tier** (`cart.md`, `orders.md`, `products.md`): the main commerce flow. The cart family also has `cart-checkout.md` and `cart-guest.md`.
- **Supporting tier**: `addresses`, `delivery`, `inventory`, `notifications`, `payments`, `returns`, `shop`, `shop-tasks`, `stats`, `stock-alerts`, `tax-rules` and `wishlist`. `shop` holds the commerce settings that `cart`, `delivery`, `orders`, `products` and `stats` read.
- **Generic tier**: reusable, non-shop concerns: `account`, `antibot`, `api-keys`, `tasks`, `locales` (with `locales-overrides.md`), `observability` (with `observability-dashboard.md`), `site`, `users` and `webhooks`.
- **`notes.md`**: the module the map labels "demo". It owns the note screens and defers rules to the server's `Note.actions`.
- **Page format**: each page opens with an "At a glance" tip giving **Owns**, **Depends on** and **Breaks if you change**, plus front matter with `type: concept`, `audience: [developer]` and (for most pages) a `group` of core, supporting or generic.

## How it connects

- **`docs/understand/`**: the horizontal pages that explain mechanisms. Module pages link back to them, for example to `state-and-routing.md` for how a Pinia store works. `start.md` points readers to `understand/start.md` for what a module is and the rules every one obeys. It points to `understand/domain-layer.md` for the paired backend's module pages.
- **`docs/`**: sibling sections that module pages link into, such as `build/api-contracts.md` (the contract-first workflow) and `reference/start.md` (file-level lookups).
- **Repository root**: each page documents a module under `src/modules/`. The test for the pages is that deleting a module's folder removes exactly one page from this site.
- **Between pages**: links mirror real module dependencies. Examples are `shop-tasks` depending on `notifications` and `tasks`, and `wishlist` depending on `cart` and `products`.

## Where to start

- **`start.md`**: the module map and the rule for which page answers which question.
- **`cart.md`** (or `orders.md`): a typical module page. Read it to see the At-a-glance format and how a core module links to its neighbours.

## Connected modules
```mermaid
flowchart LR
    m_docs_modules["docs/modules/"]
    m_docs["docs/<br/>25 files"]
    m_docs_modules --- m_docs
    style m_docs_modules stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs|docs/]]

## Files
- `docs/modules/account.md` — type: concept
- `docs/modules/addresses.md` — type: concept
- `docs/modules/antibot.md` — type: concept
- `docs/modules/api-keys.md` — type: concept
- `docs/modules/cart-checkout.md` — type: concept
- `docs/modules/cart-guest.md` — type: concept
- `docs/modules/cart.md` — type: concept
- `docs/modules/delivery.md` — type: concept
- `docs/modules/inventory.md` — type: concept
- `docs/modules/locales-overrides.md` — type: concept
- `docs/modules/locales.md` — type: concept
- `docs/modules/notes.md` — type: concept
- `docs/modules/notifications.md` — type: concept
- `docs/modules/observability-dashboard.md` — type: concept
- `docs/modules/observability.md` — type: concept
- `docs/modules/orders.md` — type: concept
- `docs/modules/payments.md` — type: concept
- `docs/modules/products.md` — type: concept
- `docs/modules/returns.md` — type: concept
- `docs/modules/shop-tasks.md` — type: concept
- `docs/modules/shop.md` — type: concept
- `docs/modules/site.md` — type: concept
- `docs/modules/start.md` — type: concept
- `docs/modules/stats.md` — type: concept
- `docs/modules/stock-alerts.md` — type: concept
- `docs/modules/tasks.md` — type: concept
- `docs/modules/tax-rules.md` — type: concept
- `docs/modules/users.md` — type: concept
- `docs/modules/webhooks.md` — type: concept
- `docs/modules/wishlist.md` — type: concept

---
[[target-repo_INDEX|← target-repo index]]
