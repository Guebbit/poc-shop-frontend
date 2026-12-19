---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: docs/modules/
files: 29
updated: 2026-12-14T15:15:54.466751+00:00
---

# docs/modules/

## Purpose

`docs/modules/` holds the per-module concept pages for the codebase wiki. Each file describes one feature area or module of the shop application. The area is named by the file, for example `cart.md`, `orders.md` or `payments.md`. All 29 pages are typed `concept`. The directory contains documentation only, not executable code.

## Key parts

The pages group by the area of the application they cover. The grouping below comes from the file names. I could not open the files, so I have not checked their contents.

- **Catalog and stock**: `products.md`, `inventory.md`, `stock-alerts.md`, `wishlist.md`.
- **Cart and checkout**: `cart.md`, `cart-checkout.md`, `cart-guest.md`.
- **Orders and fulfilment**: `orders.md`, `payments.md`, `delivery.md`, `returns.md`.
- **Customer identity and profile**: `account.md`, `users.md`, `addresses.md`, `api-keys.md`, `antibot.md`.
- **Communication and integrations**: `notifications.md`, `webhooks.md`, `notes.md`.
- **Internationalisation**: `locales.md`, `locales-overrides.md`.
- **Operations and reporting**: `observability.md`, `observability-dashboard.md`, `stats.md`, `tasks.md`, `shop-tasks.md`.
- **Application shell**: `shop.md`, `site.md`, `start.md`.

## How it connects

- The pages sit inside the repository's `docs/` tree, so this module is part of the project's documentation rather than the application itself.
- The dependency graph also links this module to the repository root (`/`). That link is the only other relationship I could confirm.
- I could not read the pages, so I can't say how they cross-reference each other or which source directories each one documents.

## Where to start

Read `shop.md` first. It most likely gives the overall picture of the application, though that is inferred from its name and I have not read it. After that, open the page for the area you are working on, such as `cart.md` or `orders.md`.

## Connected modules
```mermaid
flowchart LR
    m_docs_modules["docs/modules/"]
<<<<<<< HEAD
    m_docs["docs/<br/>25 files"]
    m_docs_modules --- m_docs
    style m_docs_modules stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs|docs/]]
=======
    m_docs_reference["docs/reference/<br/>15 files"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_docs_modules --- m_docs_reference
    m_docs_modules --- m_docs_understand
    style m_docs_modules stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs_reference|docs/reference/]] · [[target-repo_docs_understand|docs/understand/]]
>>>>>>> core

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
- `docs/modules/users.md` — type: concept
- `docs/modules/webhooks.md` — type: concept
- `docs/modules/wishlist.md` — type: concept

---
[[target-repo_INDEX|← target-repo index]]
