---
tags:
  - 2brain
  - 2brain/index
  - project/target-repo
type: index
modules: 30
<<<<<<< HEAD
updated: 2026-12-14T15:20:53.042533+00:00
=======
updated: 2026-12-19T06:55:30.447992+00:00
>>>>>>> core
---

# target-repo

<<<<<<< HEAD
This appears to be a modular e-commerce application. Its domain code lives under `src/modules/`, with one directory per area: products, cart, orders, payments, delivery, inventory, returns, account, users, API keys, webhooks, and others such as locales, notes, observability, stats, and tasks. Around those modules, `src/app/` holds application-level code, `src/infrastructure/` holds shared infrastructure, and `src/ui/` holds shared UI. Supporting material sits outside `src/`: `docs/` (including `modules/` and `understand/` sections) and `scripts/` (including `audit/` and `e2e/` subfolders), along with a large number of files at the repository root.
=======
This repository looks like a Vue-style frontend application with a modular architecture. Application code lives in `src/`, where `app/` and `infrastructure/` (HTTP and utilities) provide the shell. Feature modules under `src/modules/` cover account, users, API keys, notes, webhooks, locales, observability, antibot and site concerns, and a shared UI layer in `src/ui/` holds composables, molecules and organisms. Supporting material sits alongside it: `docs/` (modules, reference, understand) and `scripts/` for tooling such as audits, contract checks, end-to-end tests, ESLint rules, Lighthouse runs and mutation testing.
>>>>>>> core

## Module map
```mermaid
flowchart LR
<<<<<<< HEAD
    m_docs["docs/<br/>25 files"]
    m_docs_modules["docs/modules/<br/>29 files"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts["scripts/<br/>71 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_src["src/<br/>22 files"]
=======
    m_docs_modules["docs/modules/<br/>12 files"]
    m_docs_reference["docs/reference/<br/>15 files"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts["scripts/<br/>25 files"]
    m_scripts_audit["scripts/audit/<br/>39 files"]
    m_scripts_contracts["scripts/contracts/<br/>15 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_scripts_eslint["scripts/eslint/<br/>16 files"]
    m_scripts_lighthouse["scripts/lighthouse/<br/>13 files"]
    m_scripts_mutation["scripts/mutation/<br/>10 files"]
    m_src["src/<br/>28 files"]
>>>>>>> core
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
<<<<<<< HEAD
    m_src_ui["src/ui/<br/>58 files"]
    m_root["/ (repository root)<br/>554 files"]
    m_docs --- m_scripts
    m_docs --- m_scripts_e2e
    m_docs --- m_src
    m_docs --- m_src_infrastructure
    m_docs_understand --- m_src_infrastructure
=======
    m_src_ui_composables["src/ui/composables/<br/>16 files"]
    m_src_ui_molecules["src/ui/molecules/<br/>20 files"]
    m_src_ui_organisms["src/ui/organisms/<br/>14 files"]
    m_root["/ (repository root)<br/>422 files"]
    m_docs_modules --- m_docs_reference
>>>>>>> core
    m_scripts --- m_scripts_audit
    m_scripts --- m_scripts_e2e
<<<<<<< HEAD
    m_scripts --- m_src_infrastructure
    m_scripts --- m_src_modules
    m_scripts --- m_src_modules_locales
    m_scripts --- m_src_modules_orders
    m_scripts_audit --- m_scripts_e2e
=======
    m_scripts --- m_scripts_eslint
    m_scripts --- m_scripts_lighthouse
    m_scripts --- m_scripts_mutation
    m_scripts --- m_src
    m_scripts --- m_src_modules_locales
    m_scripts_audit --- m_scripts_e2e
    m_scripts_audit --- m_scripts_lighthouse
    m_scripts_audit --- m_scripts_mutation
>>>>>>> core
    m_scripts_audit --- m_src
    m_scripts_audit --- m_src_app
    m_scripts_audit --- m_src_modules
    m_scripts_audit --- m_src_modules_cart
    m_scripts_audit --- m_src_modules_locales
    m_scripts_audit --- m_src_modules_orders
    m_scripts_audit --- m_src_modules_payments
    m_scripts_e2e --- m_src_infrastructure
    m_scripts_e2e --- m_src_modules_account
<<<<<<< HEAD
    m_src --- m_src_infrastructure
    m_src --- m_src_modules
=======
    m_scripts_e2e --- m_src_modules_locales
    m_scripts_e2e --- m_src_modules_users
    m_scripts_lighthouse --- m_src_infrastructure
    m_scripts_lighthouse --- m_src_infrastructure_utils
    m_scripts_lighthouse --- m_src_modules_locales
    m_scripts_lighthouse --- m_src_modules_users
    m_scripts_lighthouse --- m_src_ui_composables
    m_scripts_mutation --- m_src_infrastructure_utils
    m_scripts_mutation --- m_src_modules_locales
    m_scripts_mutation --- m_src_modules_observability
    m_scripts_mutation --- m_src_ui_composables
    m_scripts_mutation --- m_src_ui_organisms
    m_src --- m_src_app
    m_src --- m_src_infrastructure_utils
    m_src --- m_src_modules_locales
    m_src --- m_src_modules_observability
>>>>>>> core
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

<<<<<<< HEAD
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
=======
_2 lower-traffic connection(s) hidden to keep the diagram readable._

## Modules
- [[target-repo_docs_modules|docs/modules/]] — 12 files, 3 connected modules
- [[target-repo_docs_reference|docs/reference/]] — 15 files, 3 connected modules
- [[target-repo_docs_understand|docs/understand/]] — 31 files, 3 connected modules
- [[target-repo_scripts|scripts/]] — 25 files, 9 connected modules
- [[target-repo_scripts_audit|scripts/audit/]] — 39 files, 9 connected modules
- [[target-repo_scripts_contracts|scripts/contracts/]] — 15 files, 3 connected modules
- [[target-repo_scripts_e2e|scripts/e2e/]] — 34 files, 9 connected modules
- [[target-repo_scripts_eslint|scripts/eslint/]] — 16 files, 2 connected modules
- [[target-repo_scripts_lighthouse|scripts/lighthouse/]] — 13 files, 10 connected modules
- [[target-repo_scripts_mutation|scripts/mutation/]] — 10 files, 8 connected modules
- [[target-repo_src|src/]] — 28 files, 7 connected modules
- [[target-repo_src_app|src/app/]] — 31 files, 5 connected modules
- [[target-repo_src_infrastructure|src/infrastructure/]] — 13 files, 4 connected modules
- [[target-repo_src_infrastructure_http|src/infrastructure/http/]] — 19 files, 10 connected modules
- [[target-repo_src_infrastructure_utils|src/infrastructure/utils/]] — 20 files, 17 connected modules
- [[target-repo_src_modules_account|src/modules/account/]] — 99 files, 10 connected modules
- [[target-repo_src_modules_account_components|src/modules/account/components/]] — 21 files, 3 connected modules
- [[target-repo_src_modules_account_views|src/modules/account/views/]] — 14 files, 9 connected modules
- [[target-repo_src_modules_antibot|src/modules/antibot/]] — 11 files, 2 connected modules
- [[target-repo_src_modules_api-keys|src/modules/api-keys/]] — 21 files, 4 connected modules
- [[target-repo_src_modules_locales|src/modules/locales/]] — 44 files, 11 connected modules
- [[target-repo_src_modules_notes|src/modules/notes/]] — 40 files, 4 connected modules
- [[target-repo_src_modules_observability|src/modules/observability/]] — 36 files, 5 connected modules
- [[target-repo_src_modules_site|src/modules/site/]] — 16 files, 1 connected module
- [[target-repo_src_modules_users|src/modules/users/]] — 34 files, 7 connected modules
- [[target-repo_src_modules_webhooks|src/modules/webhooks/]] — 38 files, 4 connected modules
- [[target-repo_src_ui_composables|src/ui/composables/]] — 16 files, 5 connected modules
- [[target-repo_src_ui_molecules|src/ui/molecules/]] — 20 files, 0 connected modules
- [[target-repo_src_ui_organisms|src/ui/organisms/]] — 14 files, 3 connected modules
- [[target-repo_ROOT|/ (repository root)]] — 422 files, 26 connected modules
>>>>>>> core
