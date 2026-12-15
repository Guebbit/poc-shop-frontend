---
tags:
  - 2brain
  - 2brain/index
  - project/target-repo
type: index
modules: 30
updated: 2026-12-14T15:20:53.042533+00:00
---

# target-repo

This appears to be a modular e-commerce application. Its domain code lives under `src/modules/`, with one directory per area: products, cart, orders, payments, delivery, inventory, returns, account, users, API keys, webhooks, and others such as locales, notes, observability, stats, and tasks. Around those modules, `src/app/` holds application-level code, `src/infrastructure/` holds shared infrastructure, and `src/ui/` holds shared UI. Supporting material sits outside `src/`: `docs/` (including `modules/` and `understand/` sections) and `scripts/` (including `audit/` and `e2e/` subfolders), along with a large number of files at the repository root.

## Module map
```mermaid
flowchart LR
    m_docs["docs/<br/>25 files"]
    m_docs_modules["docs/modules/<br/>29 files"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts["scripts/<br/>71 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_src["src/<br/>22 files"]
    m_src_app["src/app/<br/>31 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules["src/modules/<br/>108 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_account_components["src/modules/account/components/<br/>21 files"]
    m_src_modules_api_keys["src/modules/api-keys/<br/>21 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_delivery["src/modules/delivery/<br/>30 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_notes["src/modules/notes/<br/>40 files"]
    m_src_modules_observability["src/modules/observability/<br/>36 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_payments["src/modules/payments/<br/>60 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_returns["src/modules/returns/<br/>34 files"]
    m_src_modules_shop["src/modules/shop/<br/>22 files"]
    m_src_modules_stats["src/modules/stats/<br/>37 files"]
    m_src_modules_tasks["src/modules/tasks/<br/>32 files"]
    m_src_modules_users["src/modules/users/<br/>34 files"]
    m_src_modules_webhooks["src/modules/webhooks/<br/>38 files"]
    m_src_ui["src/ui/<br/>58 files"]
    m_root["/ (repository root)<br/>554 files"]
    m_docs --- m_scripts
    m_docs --- m_scripts_e2e
    m_docs --- m_src
    m_docs --- m_src_infrastructure
    m_docs_understand --- m_src_infrastructure
    m_scripts --- m_scripts_audit
    m_scripts --- m_scripts_e2e
    m_scripts --- m_src_infrastructure
    m_scripts --- m_src_modules
    m_scripts --- m_src_modules_locales
    m_scripts --- m_src_modules_orders
    m_scripts_audit --- m_scripts_e2e
    m_scripts_audit --- m_src
    m_scripts_audit --- m_src_app
    m_scripts_audit --- m_src_modules
    m_scripts_audit --- m_src_modules_cart
    m_scripts_audit --- m_src_modules_locales
    m_scripts_audit --- m_src_modules_orders
    m_scripts_audit --- m_src_modules_payments
    m_scripts_e2e --- m_src_infrastructure
    m_scripts_e2e --- m_src_modules_account
    m_src --- m_src_infrastructure
    m_src --- m_src_modules
    m_src_app --- m_src_infrastructure
    m_src_app --- m_src_modules_account
    m_src_infrastructure --- m_src_modules
    m_src_infrastructure --- m_src_modules_account
    m_src_infrastructure --- m_src_modules_account_components
    m_src_infrastructure --- m_src_modules_api_keys
    m_src_infrastructure --- m_src_modules_cart
    m_src_infrastructure --- m_src_modules_delivery
    m_src_infrastructure --- m_src_modules_inventory
    m_src_infrastructure --- m_src_modules_locales
    m_src_infrastructure --- m_src_modules_notes
    m_src_infrastructure --- m_src_modules_observability
    m_src_infrastructure --- m_src_modules_orders
    m_src_infrastructure --- m_src_modules_payments
    m_src_infrastructure --- m_src_modules_products
    m_src_infrastructure --- m_src_modules_returns
    m_src_infrastructure --- m_src_modules_shop
    m_src_infrastructure --- m_src_modules_stats
    m_src_infrastructure --- m_src_modules_tasks
    m_src_infrastructure --- m_src_modules_users
    m_src_infrastructure --- m_src_modules_webhooks
    m_src_infrastructure --- m_src_ui
    m_src_modules --- m_src_modules_account
    m_src_modules --- m_src_modules_cart
    m_src_modules --- m_src_modules_products
    m_src_modules_account --- m_src_modules_account_components
    m_src_modules_account --- m_src_modules_api_keys
    m_src_modules_account --- m_src_modules_cart
    m_src_modules_account --- m_src_modules_inventory
    m_src_modules_account --- m_src_modules_locales
    m_src_modules_account --- m_src_modules_notes
    m_src_modules_account --- m_src_modules_observability
    m_src_modules_account --- m_src_modules_orders
    m_src_modules_account --- m_src_modules_payments
    m_src_modules_account --- m_src_modules_products
    m_src_modules_account --- m_src_modules_returns
    m_src_modules_account --- m_src_modules_tasks
    m_src_modules_account --- m_src_modules_users
    m_src_modules_account --- m_src_modules_webhooks
    m_src_modules_cart --- m_src_modules_inventory
    m_src_modules_cart --- m_src_modules_locales
    m_src_modules_cart --- m_src_modules_orders
    m_src_modules_cart --- m_src_modules_products
    m_src_modules_inventory --- m_src_modules_locales
    m_src_modules_inventory --- m_src_modules_orders
    m_src_modules_inventory --- m_src_modules_products
    m_src_modules_locales --- m_src_modules_products
```

_36 lower-traffic connection(s) hidden to keep the diagram readable._

## Modules
- [[target-repo_docs|docs/]] — 25 files, 11 connected modules
- [[target-repo_docs_modules|docs/modules/]] — 29 files, 2 connected modules
- [[target-repo_docs_understand|docs/understand/]] — 31 files, 4 connected modules
- [[target-repo_scripts|scripts/]] — 71 files, 11 connected modules
- [[target-repo_scripts_audit|scripts/audit/]] — 40 files, 12 connected modules
- [[target-repo_scripts_e2e|scripts/e2e/]] — 34 files, 8 connected modules
- [[target-repo_src|src/]] — 22 files, 9 connected modules
- [[target-repo_src_app|src/app/]] — 31 files, 7 connected modules
- [[target-repo_src_infrastructure|src/infrastructure/]] — 54 files, 27 connected modules
- [[target-repo_src_modules|src/modules/]] — 108 files, 10 connected modules
- [[target-repo_src_modules_account|src/modules/account/]] — 113 files, 19 connected modules
- [[target-repo_src_modules_account_components|src/modules/account/components/]] — 21 files, 2 connected modules
- [[target-repo_src_modules_api-keys|src/modules/api-keys/]] — 21 files, 3 connected modules
- [[target-repo_src_modules_cart|src/modules/cart/]] — 89 files, 12 connected modules
- [[target-repo_src_modules_delivery|src/modules/delivery/]] — 30 files, 7 connected modules
- [[target-repo_src_modules_inventory|src/modules/inventory/]] — 46 files, 10 connected modules
- [[target-repo_src_modules_locales|src/modules/locales/]] — 44 files, 10 connected modules
- [[target-repo_src_modules_notes|src/modules/notes/]] — 40 files, 4 connected modules
- [[target-repo_src_modules_observability|src/modules/observability/]] — 36 files, 6 connected modules
- [[target-repo_src_modules_orders|src/modules/orders/]] — 65 files, 12 connected modules
- [[target-repo_src_modules_payments|src/modules/payments/]] — 60 files, 7 connected modules
- [[target-repo_src_modules_products|src/modules/products/]] — 70 files, 10 connected modules
- [[target-repo_src_modules_returns|src/modules/returns/]] — 34 files, 5 connected modules
- [[target-repo_src_modules_shop|src/modules/shop/]] — 22 files, 6 connected modules
- [[target-repo_src_modules_stats|src/modules/stats/]] — 37 files, 4 connected modules
- [[target-repo_src_modules_tasks|src/modules/tasks/]] — 32 files, 4 connected modules
- [[target-repo_src_modules_users|src/modules/users/]] — 34 files, 7 connected modules
- [[target-repo_src_modules_webhooks|src/modules/webhooks/]] — 38 files, 4 connected modules
- [[target-repo_src_ui|src/ui/]] — 58 files, 6 connected modules
- [[target-repo_ROOT|/ (repository root)]] — 554 files, 27 connected modules
